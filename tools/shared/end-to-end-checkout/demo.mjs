import { spawn } from 'node:child_process';
import { closeSync, openSync } from 'node:fs';
import { copyFile, mkdir, mkdtemp, rm, symlink } from 'node:fs/promises';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

export const webUrl = 'http://localhost:5173';
export const apiUrl = 'http://localhost:3000';
const root = fileURLToPath(new URL('../../../', import.meta.url));
const web = join(root, 'eshop-sut/frontend-web');
const backend = join(root, 'eshop-sut/backend');

export async function reservePort(port = 0) {
  const socket = createServer();
  await new Promise((resolve, reject) => {
    socket.once('error', reject);
    socket.listen(port, resolve);
  });
  const assigned = socket.address().port;
  await new Promise((resolve, reject) => socket.close((err) => err ? reject(err) : resolve()));
  return assigned;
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
  const lock = join(tmpdir(), 'eshop-checkout-3000-5173.lock');
  try {
    await mkdir(lock);
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error(`A demo run holds ${lock}. Remove only after confirming both demo processes exited.`);
    throw error;
  }

  let sandbox;
  let frontend;
  try {
    await reservePort(3000);
    await reservePort(5173);
    sandbox = await mkdtemp(join(tmpdir(), 'eshop-checkout-'));
    for (const name of ['server.js', 'database.js', 'package.json']) {
      await copyFile(join(backend, name), join(sandbox, name));
    }
    await symlink(join(backend, 'node_modules'), join(sandbox, 'node_modules'), 'dir');
    frontend = launch([join(web, 'node_modules/vite/bin/vite.js'), '--host', 'localhost', '--port', '5173', '--strictPort'], web, join(output, 'web.log'));
    await frontend.ready(webUrl, async (res) => (await res.text()).includes('/src/main.jsx'));

    await run(async (caseDir, test) => {
      await reservePort(3000);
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
