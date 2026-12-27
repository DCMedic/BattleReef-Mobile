// Private review captures of synthetic records from the actual web export.
// Do not use these as native store screenshots.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const out = process.env.PREVIEW_DIR;
assert.ok(out, 'Set PREVIEW_DIR to a private output directory');
fs.mkdirSync(out, { recursive: true });
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    for (const [name, width, height, scale] of [['phone',440,956,3], ['tablet',1032,1376,2]]) {
      const p = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale, reducedMotion:'reduce' });
      p.setDefaultTimeout(9000);
      const exact = t => p.getByText(t,{exact:true}).filter({visible:true}).last();
      const click = async t => exact(t).click();
      async function shot(file) {
        await p.waitForTimeout(500);
        await p.evaluate(() => document.fonts.ready);
        assert.ok(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
        await p.screenshot({path: out + '/' + name + '-' + file + '.png'});
      }
      await p.goto('http://127.0.0.1:4191/',{waitUntil:'networkidle'});
      await click('Create your first aquarium');
      await p.getByPlaceholder('Main reef').fill('Lagoon Reef');
      await p.getByPlaceholder('120').fill('120');
      await click('Create aquarium');
      for (const [k,v] of [['Temperature','78.2'],['Salinity','35'],['Alkalinity','8.6'],['pH','8.2']]) {
        await click('Log water test');
        await click(k);
        await p.getByPlaceholder('0.0').fill(v);
        if(k === 'pH') {
          await p.getByPlaceholder('0.0').blur();
          await shot('02-log');
        }
        await click('Save & view timeline');
        await exact('Timeline').waitFor();
        await p.waitForTimeout(400);
        if (k === 'pH') await shot('03-timeline');
        await click('Home');
      }
      await click('Tasks');
      await click('Add first task');
      await p.getByPlaceholder('20% water change').fill('Change 10% of the water');
      await p.getByPlaceholder('YYYY-MM-DD').fill('2027-01-02');
      await click('weekly');
      await shot('04-schedule');
      await click('Add task');
      await exact('Change 10% of the water').waitFor();
      await click('Home');
      await exact('Log water test').waitFor();
      await shot('01-overview');
      await p.close();
    }
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
