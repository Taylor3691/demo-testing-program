import { spawn } from 'node:child_process';
import { closeSync, openSync } from 'node:fs';
import { copyFile, cp, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const defaultApiPort = 3000;
const defaultWebPort = 5173;
const apiPort = configuredPort('CHECKOUT_API_PORT', defaultApiPort);
const webPort = configuredPort('CHECKOUT_WEB_PORT', defaultWebPort);
if (apiPort === webPort) throw new Error('Checkout Web and API need different ports.');
const useDefaultApi = apiPort === defaultApiPort;
const host = useDefaultApi ? 'localhost' : '127.0.0.1';
const probeHost = useDefaultApi ? undefined : host;
export const webUrl = `http://${host}:${webPort}`;
export const apiUrl = `http://${host}:${apiPort}`;
const root = fileURLToPath(new URL('../../../', import.meta.url));
const web = join(root, 'eshop-sut/frontend-web');
const backend = join(root, 'eshop-sut/backend');

function configuredPort(name, fallback) {
  if (process.env[name] === undefined) return fallback;
  const port = Number(process.env[name]);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`${name} must be an integer between 1 and 65535.`);
  }
  return port;
}

export async function reservePort(port = 0, hostname) {
  const socket = createServer();
  await new Promise((resolve, reject) => {
    socket.once('error', reject);
    socket.listen({ port, host: hostname }, resolve);
  });
  const assigned = socket.address().port;
  await new Promise((resolve, reject) => socket.close((err) => err ? reject(err) : resolve()));
  return assigned;
}

async function prepareAlternateWeb(sandbox) {
  const copy = join(sandbox, 'frontend');
  await mkdir(copy);
  for (const name of ['index.html', 'package.json', 'postcss.config.js', 'tailwind.config.js', 'vite.config.js']) {
    await copyFile(join(web, name), join(copy, name));
  }
  for (const directory of ['src', 'public']) {
    await cp(join(web, directory), join(copy, directory), { recursive: true });
  }
  await symlink(join(web, 'node_modules'), join(copy, 'node_modules'), 'dir');
  const viteConfig = join(copy, 'vite.config.js');
  await writeFile(viteConfig, (await readFile(viteConfig, 'utf8')).replace('defineConfig({', "defineConfig({\n  cacheDir: '.vite-demo',"));
  const src = join(copy, 'src');
  for (const relativePath of await readdir(src, { recursive: true })) {
    if (!/\.[jt]sx?$/.test(relativePath)) continue;
    const file = join(src, relativePath);
    const source = await readFile(file, 'utf8');
    const updated = source.replaceAll(`http://localhost:${defaultApiPort}`, apiUrl);
    if (updated !== source) await writeFile(file, updated);
  }
  return copy;
}

function launch(args, cwd, log) {
  const fd = openSync(log, 'a');
  try {
    const child = spawn(process.execPath, args, { cwd, stdio: ['ignore', fd, fd] });
    const exited = new Promise((resolve) => {
      child.once('exit', resolve);
      child.once('error', (error) => resolve(error.message));
    });
    return {
      async ready(url, accepts) {
        const deadline = Date.now() + 20_000;
        while (Date.now() < deadline) {
          try {
            const response = await fetch(url, { signal: AbortSignal.timeout(1000) });
            if (response.ok && await accepts(response)) return;
          } catch {
            // The demo process may still be starting. Poll its readiness endpoint.
          }
          const status = await Promise.race([exited, delay(100, 'running')]);
          if (status !== 'running') throw new Error(`Demo process exited (${status}). See ${log}`);
        }
        throw new Error(`Demo process did not become ready at ${url}. See ${log}`);
      },
      async stop() {
        child.kill('SIGTERM');
        const status = await Promise.race([exited, delay(2000, 'running', { ref: false })]);
        if (status === 'running') {
          child.kill('SIGKILL');
          await exited;
        }
      },
    };
  } finally {
    closeSync(fd);
  }
}

export async function withDemo(output, products, run) {
  const lock = join(tmpdir(), `eshop-checkout-${apiPort}-${webPort}.lock`);
  try {
    await mkdir(lock);
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error(`A demo run holds ${lock}. Remove only after confirming both demo processes exited.`);
    throw error;
  }

  let sandbox;
  let frontend;
  try {
    await reservePort(apiPort, probeHost);
    await reservePort(webPort, probeHost);
    sandbox = await mkdtemp(join(tmpdir(), 'eshop-checkout-'));
    for (const name of ['server.js', 'database.js', 'package.json']) {
      await copyFile(join(backend, name), join(sandbox, name));
    }
    await symlink(join(backend, 'node_modules'), join(sandbox, 'node_modules'), 'dir');
    if (!useDefaultApi) {
      const entry = join(sandbox, 'server.js');
      const source = await readFile(entry, 'utf8');
      const configured = source
        .replace(`const PORT = ${defaultApiPort};`, `const PORT = ${apiPort};`)
        .replace('app.listen(PORT, () =>', `app.listen(PORT, '${host}', () =>`);
      if (!configured.includes(`const PORT = ${apiPort};`) || !configured.includes(`app.listen(PORT, '${host}',`)) {
        throw new Error('Unable to configure the demo API port.');
      }
      await writeFile(entry, configured);
    }
    const frontendDir = useDefaultApi ? web : await prepareAlternateWeb(sandbox);
    frontend = launch([join(frontendDir, 'node_modules/vite/bin/vite.js'), '--host', host, '--port', String(webPort), '--strictPort'], frontendDir, join(output, 'web.log'));
    await frontend.ready(webUrl, async (res) => (await res.text()).includes('/src/main.jsx'));

    await run(async (caseDir, test) => {
      await reservePort(apiPort, probeHost);
      const server = launch(['server.js'], sandbox, join(caseDir, 'backend.log'));
      try {
        await server.ready(`${apiUrl}/api/products`, async (res) => {
          const catalog = await res.json();
          return Array.isArray(catalog) && products.every((row) =>
            catalog.some((item) => item.name === row.name && Number(item.price) === row.unitPrice)
          );
        });
        await test();
      } finally {
        await server.stop();
      }
    });
  } finally {
    await frontend?.stop();
    if (sandbox) await rm(sandbox, { recursive: true, force: true });
    await rm(lock, { recursive: true, force: true });
  }
}
