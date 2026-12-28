const errors = [];
const { chromium } = require('playwright');
(async () => {
  let b = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
  });
  try {
    let p = await b.newPage({ viewport: { width: 390, height: 844 } });
    p.setDefaultTimeout(15000);
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('console', (m) => {
      if (m.type() === 'error') console.log(m.text().slice(0, 300));
    });
    let click = async (t) => p.getByText(t, { exact: true }).filter({ visible: true }).first().click(),
      show = async (n) => {
        await p.waitForTimeout(550);
        console.log(n, (await p.locator('body').innerText()).slice(-500));
        await p.screenshot({ path: '/tmp/' + n + '.png' });
      };
    await p.goto('http://127.0.0.1:4191/', { waitUntil: 'networkidle' });
    await show('start');
    await p.emulateMedia({ colorScheme: 'light' });
    await show('lightSystem');
    await p.emulateMedia({ colorScheme: 'dark' });
    await click('Create your first aquarium');
    await show('newTank');
    await p.getByPlaceholder('Main reef').fill('Test Reef');
    await p.getByPlaceholder('120').fill('75');
    await click('Create aquarium');
    await show('created');
    const assert = require('node:assert/strict');
    const wait = async (t) => p.getByText(t, { exact: true }).filter({ visible: true }).first().waitFor();
    await wait('Log water test');
    await click('Inventory');
    await click('Add livestock');
    await p.getByPlaceholder('e.g. Yellow Tang').fill('Demo Pair');
    await p.getByLabel('Quantity',{exact:true}).fill('2');
    await p.getByRole('button',{name:'Add livestock',exact:true}).last().click();
    await click('Demo Pair ×2');
    await click('Deceased');
    await p.getByLabel('Possible cause of death (optional)').fill('Unconfirmed');
    await p.getByText('Mark deceased',{exact:true}).scrollIntoViewIfNeeded();
    await show('mortality');
    await click('Mark deceased');
    await wait('2 livestock records · 1 active animal');
    await show('splitPair');
    await click('Demo Pair');
    await click('Delete livestock record');
    await click('Cancel');
    await click('Delete livestock record');
    await click('Permanently delete');
    await wait('Add equipment');
    await click('Add equipment');
    await p.getByPlaceholder('e.g. Return Pump').fill('Demo pump');
    await p.getByRole('button',{name:'Add equipment',exact:true}).last().click();
    await click('Demo pump');
    await click('Delete equipment record');
    await show('gearDelete');
    await click('Permanently delete');
    await wait('Add equipment');
    assert.equal(await p.getByText('Demo pump',{exact:true}).count(),0);
    assert.deepEqual(errors, []);
    console.log('PASS');
  } finally { await b.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
