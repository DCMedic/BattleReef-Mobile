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
    await page.goto('http://127.0.0.1:4191/?session', { waitUntil: 'networkidle' });
    await page.getByText(/Session only/).waitFor();
    const remote = key => page.keyboard.press(key);
    const button = name => page.getByRole('button', { name, exact: true });
    await button('Temperature, no test yet').focus();
    for (const [direction, name] of [
      ['Right','pH'],['Right','Salinity'],['Down','Nitrate'],['Left','Ammonia'],
      ['Left','Alkalinity'],['Down','Phosphate'],['Right','Calcium'],['Right','Magnesium'],
      ['Up','Nitrate'],['Up','Salinity'],['Left','pH'],
    ]) {
      await remote('Arrow' + direction);
      assert.ok(await button(name + ', no test yet').evaluate(el => document.activeElement === el), name);
    }
    await remote('Enter');
    await button('9').click();
    await button('9').click();
    await button('Save test').click();
    await page.getByRole('alert').waitFor();
    await remote('Escape');
    await page.getByText('Select digits below').waitFor();
    for (const k of ['8','Decimal point','Decimal point','3','Delete','2']) {
      await button(k).focus();
      await remote('Enter');
    }
    await button('Save test').focus();
    await remote('Enter');
    await button('pH, 8.2 pH').waitFor();
    for (const width of [1280, 1920]) {
      await page.setViewportSize({ width, height: width * 9 / 16 });
      await page.waitForTimeout(350);
      assert.ok(await button('Delete').evaluate(el => el.getBoundingClientRect().bottom <= innerHeight));
      await page.screenshot({ path: '/tmp/remote' + width + '.png' });
    }
    await page.reload({ waitUntil: 'networkidle' });
    await button('pH, no test yet').waitFor();
    assert.deepEqual(errors, []);
    console.log('TV web smoke passed');
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
