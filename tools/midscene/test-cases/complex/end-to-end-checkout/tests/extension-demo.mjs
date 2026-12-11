import { mkdtemp, mkdir } from 'node:fs/promises';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { apiUrl, withDemo, webUrl } from '../../../../../shared/end-to-end-checkout/demo.mjs';
import data from '../../../../../shared/end-to-end-checkout/data/checkout.json' with { type: 'json' };

const output = await mkdtemp(join(tmpdir(), 'midscene-extension-'));
const terminal = createInterface({ input: process.stdin, output: process.stdout });
const commands = terminal[Symbol.asyncIterator]();
terminal.on('SIGINT', () => terminal.close());

try {
  // On macOS a service may already own the IPv4 or IPv6 loopback port by itself.
  for (const url of [apiUrl, webUrl]) {
    const port = Number(new URL(url).port);
    for (const host of ['127.0.0.1', '::1']) {
      const probe = createServer();
      await new Promise((resolve, reject) => {
        probe.once('error', reject);
        probe.listen({ host, port }, () => probe.close(resolve));
      });
    }
  }
  await withDemo(output, data.products, async (freshBackend) => {
    for (let run = 1; ; run += 1) {
      const runDir = join(output, `seed-${run}`);
      await mkdir(runDir);
      let reset = false;

      await freshBackend(runDir, async () => {
        console.log(`Backend đã seed lần ${run}. Mở ${webUrl}/login trong Chrome.`);
        console.log(`Log: ${runDir}`);
        console.log('Enter: seed lại Backend trước lượt mới. q + Enter: dừng môi trường demo.');
        const command = await commands.next();
        reset = !command.done && command.value.trim() === '';
      });

      if (!reset) return;
    }
  });
} catch (error) {
  console.error(`Không thể chạy môi trường demo: ${error.message}`);
  process.exitCode = 1;
} finally {
  terminal.close();
}
