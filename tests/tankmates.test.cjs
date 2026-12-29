const {test} = require('node:test');
const assert = require('node:assert/strict');
const {inventoryCheck} = require('../src/data/inventory-check.ts');
const tank = {id:'a', type:'reef', volumeGallons:200};
const resident = (name, fields={}) => ({name, aquariumId:'a', species:null, status:'active', quantity:1, kind:'fish', ...fields});
const check = (name, stock, fields={}, aquarium=tank) =>
  inventoryCheck({category:'livestock', name, species:'', ...fields}, aquarium, stock)?.reasons ?? [];

test('active tankmates are scoped by tank, identity, quantity and lifecycle', () => {
  const purple = resident('Purple Tang');
  assert.deepEqual(check('Achilles Tang', [
    ...['removed','deceased','quarantine'].map(status=>({...purple,status})),
    {...purple,quantity:0}, {...purple,aquariumId:'b'}, {...purple,species:'Unknown'},
    resident('Purple'), resident('Custom pet'), resident('Clarkii Clownfish')
  ]), []);
  const reasons = check('Speedy', [resident('Prince',{species:'  ZEBRASOMA  XANTHURUM '}),
    resident('Yellow Mimic Tang')], {species:'Acanthurus achilles'}, {...tank,volumeGallons:75});
  assert.equal(reasons.length,3);
  assert.match(reasons[0], /180 US gal/);
  assert.match(reasons[1], /Prince .*surgeonfish/);
  assert.match(reasons[2], /Yellow Mimic Tang .*surgeonfish/);
  assert.deepEqual(check('Ach', [purple]), []);
  assert.equal(inventoryCheck({category:'equipment', name:'Custom pump', manufacturer:'', model:''},tank,[purple]), null);
});

for (const [a,b,reason] of [
  ['Achilles Tang','Purple Tang',/surgeonfish/],
  ['Purple Tang','Yellow Tang',/Zebrasoma/],
  ['Clarkii Clownfish','Ocellaris Clownfish',/Different clownfish/],
  ['Antennata Lionfish','Pacific Cleaner Shrimp',/eat small shrimp/],
  ['Harlequin Shrimp','Chocolate Chip Sea Star',/feed on sea stars/],
]) test(a+' and '+b+' warn in either order', () => {
  for (const [candidate,existing] of [[a,b],[b,a]]) {
    const warnings = check(candidate,[resident(existing)]);
    assert.ok(warnings.some(line=>line.includes(existing) && reason.test(line)),warnings.join(' '));
  }
});

test('count individuals in groups without assuming sex or flagging a clownfish pair', () => {
  const clown = 'Ocellaris Clownfish';
  assert.deepEqual(check(clown,[resident(clown)]),[]);
  assert.match(check(clown,[resident(clown,{quantity:2})]).join(' '), /× 2 .*More than two/);
  assert.match(check(clown,[],{quantity:3}).join(' '), /New group .*More than two/);
  const fresh = {...tank,type:'freshwater'};
  assert.match(check('Betta',[resident('Finn',{species:'Betta splendens'})],{},fresh).join(' '),/Finn .*Verify sex/);
  assert.match(check('Betta',[],{quantity:2},fresh).join(' '),/New group .*Verify sex/);
});
