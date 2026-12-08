import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { config } from 'dotenv';
import { chromium } from 'playwright';
import { runCheckout } from '../../../../../shared/end-to-end-checkout/checkout.mjs';

config({ path: fileURLToPath(new URL('../../../../.env', import.meta.url)) });

await runCheckout({
  tool: 'Midscene',
  defaultOutput: fileURLToPath(new URL('../../../../midscene_run/complex/', import.meta.url)),
  async open({ mode, id, output }) {
    process.env.MIDSCENE_RUN_DIR = join(output, 'midscene');
    const { PlaywrightAgent } = await import('@midscene/web/playwright/agent');
    const browser = await chromium.launch({ channel: 'chrome', headless: process.env.HEADLESS !== 'false' });
    try {
      const page = await browser.newPage({
        viewport: { width: 1920, height: 1080 },
        deviceScaleFactor: 1.25,
        colorScheme: 'light',
      });
      const agent = new PlaywrightAgent(page, { reportFileName: id, generateReport: true, cache: false });
      return {
        page,
        async addProduct(name, target) {
          const prompt = `The blue Thêm vào giỏ button on the card titled "${name}".`;
          if (mode === 'ai') {
            await agent.aiTap(prompt);
          } else {
            const xpath = `//h2[normalize-space(.)="${name}"]/following-sibling::div/button[normalize-space(.)="Thêm vào giỏ"]`;
            await target.waitFor();
            await agent.aiTap({ prompt, xpath });
          }
        },
        async record(title) {
          await agent.recordToReport(title);
        },
        async close() {
          try {
            await agent.destroy();
          } finally {
            await browser.close();
          }
        },
      };
    } catch (error) {
      await browser.close();
      throw error;
    }
  },
});
