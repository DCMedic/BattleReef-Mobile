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
    const checkSelector = async (subtitle) => {
      const label = p.getByText(subtitle, { exact: true }).filter({ visible: true }).first();
      const selector = p.getByRole('button', { name: 'Switch aquarium, Test Reef', exact: true }).first();
      await label.waitFor();
      await selector.waitFor();
      const [above, below] = await Promise.all([label.boundingBox(), selector.boundingBox()]);
      assert.ok(above && below && below.y >= above.y + above.height, 'Selector must follow ' + subtitle);
    };
    await wait('Log water test');
    await checkSelector('Your aquarium, understood.');
    await p.context().setOffline(true);
    await click('Log water test');
    await show('readingForm');
    await checkSelector('Record a manual test for Test Reef. Parameter choices adapt to this aquarium type.');
    await p.getByPlaceholder('0.0').fill('78.2');
    await click('Save & view timeline');
    await show('timeline');
    await click('Charts');
    await click('All');
    await wait('One sample. No change to compare.');
    await wait('Samples');
    await show('chart');
    await click('Insights');
    await wait('One sample. No change to compare.');
    await click('History');
    await click('Tasks');
    await checkSelector('Maintenance for Test Reef');
    await click('Add first task');
    await p.getByPlaceholder('20% water change').fill('Filter check');
    let date = p.getByPlaceholder('YYYY-MM-DD');
    await date.fill('2027-02-30');
    await wait('Enter a valid date in YYYY-MM-DD format.');
    await date.fill('2027-01-11');
    await click('Choose date ▾');
    await show('calendar');
    await p.getByRole('button',{name:'Tue Jan 12 2027'}).click();
    assert.equal(await date.inputValue(),'2027-01-12');
    await p.getByLabel('Reminder time', {exact:true}).fill('14:45');
    await click('Choose time ▾');
    await wait('Use 14:45');
    await show('clock');
    await click('Use 14:45');
    await click('Reminder sound · Silent');
    await click('weekly');
    await show('taskform');
    await p.getByText('Add task', { exact: true }).filter({ visible: true }).last().click();
    await wait('Filter check');
    await click('Filter check');
    await wait('Completed · Undo');
    await show('tasks');
    await click('Completed · Undo');
    await wait('Jan 12, 2027');
    assert.equal(await p.getByText('Filter check', { exact: true }).count(), 1);
    await click('Filter check');
    await wait('Completed · Undo');
    assert.equal(await p.getByText('Filter check', { exact: true }).count(), 2);
    await click('More');
    const { expo } = require('../app.json');
    await wait('BattleReef Mobile · Beta ' + expo.version + ' (' + expo.ios.buildNumber + ')');
    await show('more');
    assert.ok(await p.locator('img').evaluateAll(nodes => nodes.every(img => img.complete && img.naturalWidth)));
    const save = async (t, file) => {
      const pending = p.waitForEvent('download');
      await click(t);
      await (await pending).saveAs('/tmp/' + file);
    };
    await save('Export BattleReef backup', 'tank.json');
    await save('Export water tests as CSV', 'tank.csv');
    const backup = require('/tmp/tank.json');
    assert.match(require('node:fs').readFileSync('/tmp/tank.csv', 'utf8'), /78.2/);
    assert.equal(backup.data.readings[0].value, 78.2);
    assert.equal(backup.data.tasks.length, 2);
    assert.ok(backup.data.tasks.every(t => t.sound && new Date(t.dueAt).getHours() === 14));
    await click('Add aquarium');
    await show('secondForm');
    await p.getByPlaceholder('Main reef').fill('North Lagoon Coral Nursery and Quarantine System');
    await p.getByPlaceholder('120').fill('25');
    await click('Create aquarium');
    await click('Home');
    await wait('No readings yet');
    await show('longTank');
    await p.context().setOffline(false);
    await wait('No readings yet');
    await p.context().setOffline(true);
    await p.getByRole('button',{name:/Switch aquarium,/}).first().click();
    await click('Test Reef');
    await p.getByText('78.2', { exact: false }).filter({ visible: true }).first().waitFor();
    await p.context().setOffline(false);
    await p.reload({ waitUntil: 'networkidle' });
    await p.getByText('78.2', { exact: false }).filter({ visible: true }).first().waitFor();
    await show('reloaded');
    assert.match(await p.locator('body').innerText(), /78.2/);
    await p.close();
    p = await b.newPage({ viewport: { width: 320, height: 740 } });
    p.setDefaultTimeout(15000);
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('dialog', async (d) => {
      console.log(d.message());
      await d.accept();
    });
    await p.goto('http://127.0.0.1:4191/', { waitUntil: 'networkidle' });
    await click('More');
    await click('Restore BattleReef backup');
    const bad = structuredClone(backup);
    bad.data.readings[0].parameter = 'invalid';
    const badfile = p.waitForEvent('filechooser');
    await click('Choose BattleReef backup');
    const reject = p.waitForEvent('dialog');
    await (
      await badfile
    ).setFiles({
      name: 'invalid.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(bad)),
    });
    assert.match((await reject).message(), /Unknown water parameter/);
    const chooser = p.waitForEvent('filechooser');
    await click('Choose BattleReef backup');
    await (await chooser).setFiles('/tmp/tank.json');
    await wait('Restore as new aquarium');
    const nameField = p.getByLabel('New aquarium name',{exact:true});
    assert.equal(await nameField.inputValue(),backup.data.aquarium.name);
    await nameField.fill(' ');
    await wait('Enter a name with 2 to 60 characters.');
    await nameField.scrollIntoViewIfNeeded();
    await show('restoreError');
    await nameField.fill('  Nursery reef  ');
    for (const [width,height] of [[390,844],[844,390],[768,1024],[1440,900],[320,740]]) {
      await p.setViewportSize({width,height});
      await nameField.evaluate(el=>el.scrollIntoView({block:'center'}));
      await show('restore'+width);
      assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth));
    }
    await show('restore');
    await click('Restore as new aquarium');
    await wait('Log water test');
    await wait('Nursery reef');
    await show('restored');
    assert.match(await p.locator('body').innerText(), /78.2/);
    await p.setViewportSize({ width: 768, height: 1024 });
    await show('tablet');
    await p.setViewportSize({ width: 507, height: 768 });
    await show('split');
    await p.setViewportSize({ width: 768, height: 1024 });
    for (const [width, height] of [
      [1024, 768],
      [844, 390],
      [1920, 1080],
    ]) {
      await p.setViewportSize({ width, height });
      await show('home' + width);
      await wait('Log water test');
      assert.ok(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
    }
    await click('Timeline');
    await click('Charts');
    await click('All');
    await wait('Samples');
    for (const [width,height] of [[320,740],[844,390],[768,1024],[1440,900]]) {
      await p.setViewportSize({width,height});
      await show('chart'+width);
      assert.ok(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
    }
    await click('More');
    await click('Delete aquarium');
    await wait('Create your first aquarium');
    // Start a fresh tab stack after deletion so hidden screen titles cannot match the navigation tabs.
    await p.reload({waitUntil:'networkidle'});
    await wait('Create your first aquarium');
    const series = structuredClone(backup);
    series.data.readings = [77.1, 77.8, 78.4, 77.5, 79.4, 80.4, 79.1, 78.2].map((value,i) => ({
      ...backup.data.readings[0],value,id:'reading_'+i,recordedAt:new Date(Date.now()-(7-i)*86400000).toISOString(),
    }));
    await click('More');
    await click('Restore BattleReef backup');
    const seriesFile = p.waitForEvent('filechooser');
    await click('Choose BattleReef backup');
    await (await seriesFile).setFiles({name:'series.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(series))});
    await click('Restore as new aquarium');
    await wait('Log water test');
    await click('Timeline');
    await click('Charts');
    await click('All');
    await wait('Samples');
    await p.setViewportSize({width:390,height:844});
    await click('Previous');
    await p.getByText(/79.1 °F In range/).first().waitFor();
    await show('chartSeries');
    await click('Next');
    await click('Bar');
    await wait('Full scale · 0–80.4 °F');
    await click('Focused');
    await wait('Focused scale · 76–80.4 °F');
    await p.getByText(/Mean 78.5 · High/).first().waitFor();
    for (const [width,height] of [[320,740],[844,390],[768,1024],[1440,900],[390,844]]) {
      await p.setViewportSize({width,height});
      await p.getByText('Focused scale · 76–80.4 °F',{exact:true}).evaluate(el=>el.scrollIntoView({block:'center'}));
      await show('focused'+width);
      assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth));
    }
    await click('From zero');
    await wait('Full scale · 0–80.4 °F');
    await show('chartBars');
    await click('Insights');
    await wait('7 of 8 within current target');
    await show('chartInsights');
    await click('Inventory');
    await click('Add livestock');
    const fish = p.getByPlaceholder('e.g. Yellow Tang');
    await fish.waitFor();
    // The web preview serves bundled static assets over localhost.
    await fish.fill('Abramites hypselonotus');
    await wait('Marbled headstander');
    await click('View profile');
    await wait('FishBase species record');
    await p.waitForFunction(() => Array.from(document.images).some(img => img.naturalWidth === 330 && img.naturalHeight === 329));
    await show('chart-library-fishbase');
    await p.getByText('Use this profile',{exact:true}).scrollIntoViewIfNeeded();
    await show('chart-library-fishbase-credit');
    await p.getByText(/Wild diet examples/).first().waitFor();
    await p.getByText(/Freshwater profile in a marine aquarium/).first().waitFor();
    await click('Hide profile');
    await fish.fill('Acropora anthocercis');
    await click('View profile');
    await wait('Group care');
    await p.getByText('Group care',{exact:true}).evaluate(el => el.scrollIntoView({block:'center'}));
    await show('chart-library-context');
    await click('Hide profile');
    await fish.fill('Red Thorny Sea Star');
    await click('View profile');
    await wait('GBIF identity ↗');
    await p.getByText('GBIF identity ↗',{exact:true}).evaluate(el => el.scrollIntoView({block:'center'}));
    await show('chart-library-identity');
    await click('Hide profile');
    await fish.fill('Phenacogrammus interruptus');
    await click('View profile');
    await wait('Supplier care example');
    await wait('Aquatic Arts listing ↗');
    await wait('Seriously Fish profile ↗');
    for (const [width,height] of [[320,700],[390,844],[768,1024],[844,390],[1024,768],[1440,900]]) {
      await p.setViewportSize({width,height});
      await p.getByText('Supplier care example',{exact:true}).evaluate(el => el.scrollIntoView({block:'start'}));
      await show('chart-library-supplier-' + width);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await p.setViewportSize({width:320,height:700});
    const supplierHeader = p.getByText('Supplier care example',{exact:true});
    await supplierHeader.evaluate(el => {
      for (const node of el.parentElement.querySelectorAll('[dir="auto"]')) {
        if (!node.children.length) node.style.fontSize = (parseFloat(getComputedStyle(node).fontSize) * 2) + 'px';
      }
      el.scrollIntoView({block:'start'});
    });
    await show('chart-library-supplier-enlarged');
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await click('Hide profile');
    await p.setViewportSize({width:390,height:844});
    await fish.fill('Heterocentrotus mamillatus');
    await wait('Pencil Urchin, Red Slate');
    await click('View profile');
    await wait('SeaLifeBase synonym ↗');
    await p.getByText('SeaLifeBase synonym ↗',{exact:true}).evaluate(el => el.scrollIntoView({block:'center'}));
    await show('chart-library-synonym');
    await click('Hide profile');
    await fish.fill('Valenciennea bella');
    await wait('Bella Goby');
    await click('View profile');
    await wait('WoRMS spelling ↗');
    await click('Hide profile');
    await fish.fill('Acanthastrea brevis');
    await click('View profile');
    await wait('Tidal Gardens profile ↗');
    for (const [width,height] of [[320,700],[390,844],[768,1024],[844,390],[1440,900]]) {
      await p.setViewportSize({width,height});
      await p.getByText(/^Group guidance · Watch for tentacle/).first().evaluate(el => el.scrollIntoView({block:'center'}));
      await show('chart-library-care-' + width);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await click('Hide profile');
    await p.setViewportSize({width:390,height:844});
    await fish.fill('Chelmon rostratus');
    await click('View profile');
    await wait('Species photo by portioid · iNaturalist');
    await p.getByText('Species photo by portioid · iNaturalist',{exact:true}).first().evaluate(el => el.scrollIntoView({block:'center'}));
    await show('chart-library-butterfly');
    await click('Hide profile');
    await fish.fill('Turbo fluctuosus');
    await wait('Mexican Turbo Snail');
    await click('View profile');
    await wait('Name evidence ↗');
    await wait('WoRMS reference ↗');
    for (const [width,height] of [[320,700],[390,844],[768,1024],[844,390],[1440,900]]) {
      await p.setViewportSize({width,height});
      await p.getByText(/Reference name · Turbo fluctuosus/).first().evaluate(el => el.scrollIntoView({block:'center'}));
      await show('chart-library-name-' + width);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await click('Hide profile');
    await p.setViewportSize({width:390,height:844});
    await fish.fill('Cryptocoryne parva');
    await click('View profile');
    const plantCredit = 'Species photo by Fiala06 · AquariumPlantDB';
    await wait(plantCredit);
    for (const [width,height] of [[320,700],[390,844],[768,1024],[844,390],[1440,900]]) {
      await p.setViewportSize({width,height});
      await p.getByText(plantCredit,{exact:true}).first().evaluate(el => el.scrollIntoView({block:'center'}));
      await show('chart-library-plant-' + width);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await click('Hide profile');
    await p.setViewportSize({width:390,height:844});
    await fish.fill('Symphysodon aequifasciatus');
    await click('View profile');
    const discusCredit = 'Species photo by Brian Gratwicke · Flickr';
    await wait(discusCredit);
    await p.getByText(discusCredit,{exact:true}).first().evaluate(el => el.scrollIntoView({block:'center'}));
    await show('chart-library-flickr');
    await click('Hide profile');
    await fish.fill('Pseudanthias pictilis');
    await click('View profile');
    await wait('Species photo by John E. Randall · GBIF');
    await p.getByText('Species photo by John E. Randall · GBIF',{exact:true}).first().evaluate(el => el.scrollIntoView({block:'center'}));
    await show('chart-library-gbif');
    await click('Hide profile');
    await fish.fill('Panda Goby');
    await click('View profile');
    await p.getByText(/Confirm the species before relying/).first().waitFor();
    await show('chart-library-uncertain');
    await click('Hide profile');
    await fish.fill('Acanthastrea pachysepta');
    await click('View profile');
    await wait('Species photo by Debra Baker · iNaturalist');
    await p.getByText('Species photo by Debra Baker · iNaturalist',{exact:true}).evaluate(el => el.scrollIntoView({block:'center'}));
    await show('chart-library-naturalist');
    await click('Hide profile');
    await fish.fill('Ctenoides scaber');
    await wait('Flame Scallop');
    await click('View profile');
    await p.getByText(/WoRMS accepted name · Ctenoides scaber/).first().waitFor();
    await show('chart-library-worms');
    await click('Hide profile');
    await fish.fill('Amphiprion frenatus');
    await wait('Tomato Clownfish');
    await click('View profile');
    await wait('Species photo by Lonnie Huffman · Wikimedia Commons');
    await click('Next photo · 1 of 2');
    await wait('Species photo by Brian Gratwicke · Wikimedia Commons');
    await wait('CC BY 2.0 ↗');
    await p.waitForFunction(() => Array.from(document.images).some(img => img.naturalWidth === 500 && img.naturalHeight === 356));
    for (const [width, height] of [[320,568],[390,844],[768,1024],[844,390],[1440,900]]) {
      await p.setViewportSize({width,height});
      await p.getByText('Next photo · 2 of 2',{exact:true}).evaluate(el => el.scrollIntoView({block:'start'}));
      await show('chart-library-gallery-' + width);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await p.setViewportSize({width:390,height:844});
    await click('Next photo · 2 of 2');
    await wait('Species photo by Lonnie Huffman · Wikimedia Commons');
    await click('Hide profile');
    await fish.fill('Achilles Tang');
    await wait('Achilles Tang');
    await click('View profile');
    await wait('Supplier guidance');
    await p.waitForFunction(() => Array.from(document.images).some(img => img.naturalWidth === 500));
    await p.getByText(/below the supplier minimum of 180 US gal/).first().waitFor();
    for (const [width,height] of [[320,700],[390,844],[768,1024],[844,390],[1024,768],[1440,900]]) {
      await p.setViewportSize({width,height});
      await p.getByText('Check before adding',{exact:true}).evaluate(el => el.scrollIntoView({block:'start'}));
      await show('chart-library-advisory-' + width);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await p.setViewportSize({width:390,height:844});
    await show('chart-library-achilles');
    await p.setViewportSize({width:320,height:700});
    const header = p.getByText('Check before adding',{exact:true});
    await header.evaluate(el => {
      for (const node of el.parentElement.children) {
        node.style.fontSize = (2 * parseFloat(getComputedStyle(node).fontSize)) + 'px';
      }
      el.scrollIntoView({block:'start'});
    });
    await show('chart-library-advisory-enlarged');
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await header.evaluate(el => {
      for (const node of el.parentElement.children) node.style.removeProperty('font-size');
    });
    await p.setViewportSize({width:390,height:844});
    await click('Hide profile');
    await fish.fill('Clark');
    await click('View profile');
    await wait('Group guidance');
    await p.waitForFunction(() => Array.from(document.images).some(img => img.naturalWidth === 500));
    for (const [width,height] of [[320,700],[844,390],[768,1024],[390,844]]) {
      await p.setViewportSize({width,height});
      await show('chart-library-photo-' + width);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await p.getByText('Use this profile',{exact:true}).scrollIntoViewIfNeeded();
    await show('chart-library-credit');
    await click('Hide profile');
    await p.context().setOffline(true);
    await fish.fill('Clark');
    await wait('Clarkii Clownfish');
    for (const [width,height] of [[320,700],[844,390],[768,1024],[1440,900],[390,844]]) {
      await p.setViewportSize({width,height});
      await show('chart-library-fish-' + width);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await click('View profile');
    await wait('Group guidance');
    await click('Use this profile');
    assert.equal(await p.getByPlaceholder('Scientific name').inputValue(),'Amphiprion clarkii');
    await p.getByRole('button',{name:'Add livestock',exact:true}).last().click();
    await wait('Clarkii Clownfish');
    await p.context().setOffline(false);
    await click('Add equipment');
    const gear = p.getByPlaceholder('e.g. Return Pump');
    await gear.waitFor();
    await p.context().setOffline(true);
    await gear.fill('Orbit 4 Cross-Flow Pump');
    await wait('AquaIllumination Orbit 4 Cross-Flow Pump');
    await click('View profile');
    await wait('Retailer specifications');
    await wait('Flow Rate · Up to 4000 GPH (Approx.)');
    await p.getByRole('link', { name: /Manufacturer source/ }).waitFor();
    for (const [width,height] of [[320,700],[844,390],[768,1024],[1440,900],[390,844]]) {
      await p.setViewportSize({width,height});
      await show('chart-library-retailer-' + width);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await click('Hide profile');
    await gear.fill('MP-40');
    await wait('EcoTech Marine VorTech MP40 QD');
    for (const [width,height] of [[320,700],[844,390],[768,1024],[1440,900],[390,844]]) {
      await p.setViewportSize({width,height});
      await show('chart-library-gear-' + width);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await click('View profile');
    await wait('Manufacturer specifications');
    await wait('Reference library · 1 match');
    await show('chart-library-specs');
    await click('Use this profile');
    assert.equal(await p.getByPlaceholder('Manufacturer',{exact:true}).inputValue(),'EcoTech Marine');
    assert.equal(await p.getByPlaceholder('Model',{exact:true}).inputValue(),'VorTech MP40 QD');
    await show('chart-library-selected');
    await p.getByRole('button',{name:'Add equipment',exact:true}).last().click();
    await wait('EcoTech Marine VorTech MP40 QD');
    await click('Add equipment');
    await gear.fill('MP40');
    await p.getByRole('button',{name:/^Use EcoTech Marine VorTech MP40 QD/}).click();
    await p.getByPlaceholder('Manufacturer',{exact:true}).fill('Workshop');
    await gear.fill('Custom manifold');
    await wait('No library matches');
    await show('chart-library-custom');
    await click('Use custom name');
    assert.equal(await p.getByPlaceholder('Manufacturer',{exact:true}).inputValue(),'Workshop');
    assert.equal(await p.getByPlaceholder('Model',{exact:true}).inputValue(),'');
    await p.getByRole('button',{name:'Add equipment',exact:true}).last().click();
    await wait('Custom manifold');
    // LifeReef is a bundled equipment edition, available with networking disabled.
    await click('Add equipment');
    await gear.fill('HVS3-24');
    await p.getByRole('button', { name: 'View profile for LifeReef HVS3-24' }).click();
    await wait('Manufacturer specifications');
    await p.getByText(/Minimum pump rating · 900 US gal\/h/).waitFor();
    await p.getByText(/Rear clearance · 8 in/).waitFor();
    for (const [width,height] of [[320,700],[844,390],[768,1024],[1440,900],[390,844]]) {
      await p.setViewportSize({width,height});
      await p.getByText(/Minimum pump rating · 900 US gal\/h/).scrollIntoViewIfNeeded();
      await show('chart-library-lifereef-' + width);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await click('Use this profile');
    assert.equal(await p.getByPlaceholder('Manufacturer',{exact:true}).inputValue(),'LifeReef');
    assert.equal(await p.getByPlaceholder('Model',{exact:true}).inputValue(),'HVS3-24');
    await p.getByRole('button',{name:'Add equipment',exact:true}).last().click();
    await wait('LifeReef HVS3-24');
    // Search the light fixture offline, check the model-specific profile and save deliberately.
    await click('Add equipment');
    await gear.fill('K7 V4');
    await p.getByRole('button', { name: 'View profile for NooPsyche K7 PRO IV' }).click();
    await wait('Manufacturer specifications');
    await p.getByText(/Power · 100 W \(storefront rating\)/).waitFor();
    await p.getByText(/AP connection only for PRO IV/).waitFor();
    for (const [width,height] of [[320,700],[844,390],[768,1024],[1440,900],[390,844]]) {
      await p.setViewportSize({width,height});
      await p.getByText(/Power · 100 W \(storefront rating\)/).scrollIntoViewIfNeeded();
      await show('chart-library-noopsyche-' + width);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await click('Use this profile');
    assert.equal(await p.getByPlaceholder('Manufacturer',{exact:true}).inputValue(),'NooPsyche');
    assert.equal(await p.getByPlaceholder('Model',{exact:true}).inputValue(),'K7 PRO IV');
    await p.getByRole('button',{name:'Add equipment',exact:true}).last().click();
    await wait('NooPsyche K7 PRO IV');
    // A warning must work without opening View profile, including exact typed names.
    for (const [action, name, input, reason] of [
      ['Add livestock', 'Achilles Tang', fish, /below the supplier minimum of 180 US gal/],
      ['Add equipment', 'Fluval 107', gear, /listed range is 10–30 US gal/],
      ['Add equipment', 'LifeReef VS3-30', gear, /listed range is 250–400 US gal/],
    ]) {
      const submit = () => p.getByRole('button', { name: action, exact: true }).last().click();
      await click(action);
      await input.fill(name);
      await p.getByRole('button', { name: 'Use ' + name + ',' }).first().click();
      const preview = p.getByTestId('inventory-preview');
      await preview.getByText(reason).waitFor();
      await preview.getByText(/Test Reef/).waitFor();
      assert.equal(await p.getByText('Add Anyway', {exact:true}).count(), 0);
      await submit();
      await wait('Add Anyway');
      await p.getByText(reason).filter({ visible: true }).first().waitFor();
      await click('Keep Editing');
      assert.equal(await input.inputValue(), name);
      await submit();
      await click('Discard');
      await wait('Inventory');
      await input.waitFor({state:'hidden'});
      assert.equal(await p.getByText(name, { exact: true }).filter({visible:true}).count(), 0);
      await click(action);
      await input.fill(name);
      await preview.getByText(reason).waitFor();
      await input.fill('Unknown custom entry');
      await preview.waitFor({state:'hidden'});
      await input.fill(name);
      await submit();
      await click('Add Anyway');
      await input.waitFor({state:'hidden'});
      await wait(name);
      assert.equal(await p.getByText(name, { exact: true }).filter({visible:true}).count(), 1);
    }
    // The saved Achilles must trigger a warning on the next addition in either path.
    await click('Add livestock');
    await fish.fill('Purple Tang');
    await click('View profile');
    const pair = 'Achilles Tang · Achilles Tangs may attack other surgeonfish.';
    await wait(pair);
    await click('Hide profile');
    await p.getByRole('button', { name: 'Use Purple Tang,' }).first().click();
    const inline = p.getByTestId('inventory-preview');
    await inline.getByText(pair, {exact:true}).waitFor();
    for (const [width,height] of [[320,700],[390,844],[768,1024],[844,390],[1440,900]]) {
      await p.setViewportSize({width,height});
      await inline.evaluate(el => el.scrollIntoView({block:'center'}));
      await show('inline-warning-' + width);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await p.setViewportSize({width:390,height:844});
    await p.getByRole('button', { name: 'Add livestock', exact: true }).last().click();
    await wait(pair);
    await click('Keep Editing');
    assert.equal(await fish.inputValue(), 'Purple Tang');
    await p.getByRole('button', { name: 'Add livestock', exact: true }).last().click();
    await click('Discard');
    await fish.waitFor({state:'hidden'});
    assert.equal(await p.getByText('Purple Tang',{exact:true}).filter({visible:true}).count(),0);
    assert.deepEqual(errors, []);
    console.log('PASS');
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
