import { strict as assert } from 'node:assert';
import { fileURLToPath } from 'node:url';
import { localBrowser, Stagehand } from '@browserbasehq/stagehand';
import { chromium } from 'playwright';
import { generateWithDeepSeek } from '../../../../index.ts';
import { runCheckout } from '../../../../../shared/end-to-end-checkout/checkout.mjs';
import { reservePort } from '../../../../../shared/end-to-end-checkout/demo.mjs';

await runCheckout({
  tool: 'Stagehand',
  defaultOutput: fileURLToPath(new URL('../../../../stagehand_run/complex/', import.meta.url)),
  async open({ mode }) {
    const port = await reservePort();
    const browser = await localBrowser.launch({
      port, headless: process.env.HEADLESS !== 'false',
      viewport: { width: 1920, height: 1080 },
      args: ['--force-device-scale-factor=1.25', '--force-light-mode'],
    });
    let stagehand: Stagehand | undefined;
    try {
      stagehand = await Stagehand.create({ browser, model: { generate: generateWithDeepSeek } });
      const [stagehandPage] = await browser.context.pages();
      const connection = await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
      const [page] = connection.contexts()[0].pages();
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.emulateMedia({ colorScheme: 'light' });

      return {
        page,
        async addProduct(name, target) {
          const description = `Click the Thêm vào giỏ button in the product card with heading "${name}".`;
          const action = mode === 'ai'
            ? (await stagehand!.observe(description, { page: stagehandPage, timeout: 30_000 })).data
            : [{
                selector: await target.evaluate((element) => {
                  const path = [];
                  for (let node = element; node.parentElement; node = node.parentElement) {
                    path.unshift(`*[position()=${Array.from(node.parentElement.children).indexOf(node) + 1}]`);
                  }
                  return 'xpath=/html/' + path.join('/');
                }),
                description,
                method: 'click',
                arguments: [],
              }];
          assert.equal(action.length, 1, 'Stagehand must resolve exactly one cart action.');
          assert.equal(action[0].method, 'click', 'Stagehand must plan a click.');
          const result = await stagehand!.act(action[0], { page: stagehandPage, timeout: 10_000 });
          assert(result.data.success, result.data.message);
        },
        async close() {
          try {
            await stagehand?.close();
          } finally {
            await browser.close();
          }
        },
      };
    } catch (error) {
      try {
        await stagehand?.close();
      } finally {
        await browser.close();
      }
      throw error;
    }
  },
});
