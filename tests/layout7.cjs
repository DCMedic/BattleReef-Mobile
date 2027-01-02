// Run with bash tests/browser.sh dist layout7 after exporting web.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { performance } = require('node:perf_hooks');
(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH});
  try {
    const p = await browser.newPage({viewport: {width:390,height:844}, reducedMotion:'reduce'});
    p.setDefaultTimeout(12000);
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    const label = t => p.getByText(t,{exact:true}).filter({visible:true}).first();
    const click = t => p.getByText(t,{exact:true}).filter({visible:true}).last().click();
    const t0 = performance.now();
    await p.goto('http://127.0.0.1:4191/',{waitUntil:'domcontentloaded'});
    await label('Create your first aquarium').waitFor();
    console.log('First usable screen ms', Math.round(performance.now()-t0));
    await click('Create your first aquarium');
    const name = 'Build 7 Photo Recovery Reef';
    await p.getByPlaceholder('Main reef').fill(name);
    await p.getByPlaceholder('120').fill('250');
    await click('Create aquarium');
    await label('Log water test').waitFor();
    await p.context().setOffline(true);
    await click('Inventory');
    await click('Add equipment');
    await p.getByPlaceholder('e.g. Return Pump').fill('GHL Automatic Fish Feeder');
    await p.getByRole('button',{name:/Use GHL Automatic Fish Feeder,/}).first().click();
    await p.getByRole('button',{name:'Add equipment',exact:true}).last().click();
    await label('GHL Automatic Fish Feeder').waitFor();
    const timings = [];
    for (const width of [390,320,390,320,390,768,844,1024,1440]) {
      await p.setViewportSize({width,height:width===844?390:900});
      for (const [tab, target] of [['Home','Log water test'],['Timeline','Equipment installed'],[width<360?'Stock':'Inventory','Add equipment'],['More','About this beta']]) {
        const start = performance.now();
        await click(tab);
        await label(target).waitFor();
        timings.push(Math.round(performance.now()-start));
        await label(target).scrollIntoViewIfNeeded();
        await p.evaluate(() => document.fonts.ready);
        const clipped = await p.evaluate(() => [...document.querySelectorAll('[dir="auto"]')]
          .filter(el => !el.closest('[inert]') && el.clientWidth && el.scrollWidth > el.clientWidth+2 && el.getBoundingClientRect().width)
          .map(el => el.innerText.slice(0,70)));
        assert.deepEqual(clipped,[],tab+' '+width+' clipped '+clipped);
        if (process.env.PREVIEW_DIR) await p.screenshot({path:process.env.PREVIEW_DIR+'/'+width+'-'+tab+'.png'});
      }
    }
    await click('Inventory');
    await click('Add livestock');
    const input = p.getByPlaceholder('e.g. Yellow Tang');
    await input.fill('Ocellaris Clownfish');
    await p.getByRole('button',{name:/Use Ocellaris Clownfish,/}).first().click();
    for(const width of [320,844,390]) {
      await p.setViewportSize({width,height:width===844?390:844});
      assert.equal(await input.inputValue(),'Ocellaris Clownfish');
      await p.getByRole('button',{name:'Switch aquarium, '+name}).last().waitFor();
    }
    assert.deepEqual(errors,[]);
    console.log('Tab click to visible content ms', timings.length, 'median', timings.sort((a,b)=>a-b)[18], 'max',timings.at(-1));
  } finally { await browser.close(); }
})().catch(e=>{console.error(e); process.exitCode=1;});
