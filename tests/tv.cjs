const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: ['--no-sandbox', '--disable-gpu'],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('http://127.0.0.1:4191/', { waitUntil: 'networkidle' });
    await page.getByText('TV test reef').waitFor({ timeout: 10000 });
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.getByText('pH (pH)', { exact: true }).waitFor({ timeout: 4000 });
    await page.getByPlaceholder('Enter value').fill('8.2');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.getByText(/8\.20/).first().waitFor({ timeout: 4000 });
    await page.reload({ waitUntil: 'networkidle' });
    await page.getByText(/8\.20/).first().waitFor({ timeout: 4000 });
    for (const width of [1920, 1280]) {
      await page.setViewportSize({ width, height: (width * 9) / 16 });
      await page.keyboard.press('Tab');
      await page.waitForTimeout(350);
      await page.screenshot({ path: '/tmp/tv' + width + '.png' });
      assert.ok(
        await page.getByText('Save test').evaluate((el) => el.getBoundingClientRect().bottom <= innerHeight),
      );
    }
    assert.deepEqual(errors, []);
    console.log('TV web smoke passed');
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
