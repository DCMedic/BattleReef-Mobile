const { test } = require('node:test');
const assert = require('node:assert/strict');
const { inventoryCheck } = require('../src/data/inventory-check.ts');
const reef = { type: 'reef', volumeGallons: 75 };
const fresh = { type: 'planted', volumeGallons: 200 };
const fish = (name, tank = reef, species = '') =>
  inventoryCheck({ category: 'livestock', name, species }, tank)?.reasons.join(' ');
const gear = (name, tank = reef, manufacturer = '', model = '') =>
  inventoryCheck({ category: 'equipment', name, manufacturer, model }, tank)?.reasons.join(' ');

test('exact livestock entries, including a nickname and scientific identifier, use the current tank', () => {
  assert.match(fish('  ACHILLES  Tang '), /75 US gal.*180 US gal/);
  assert.doesNotMatch(fish('Achilles Tang'), /reef compatible/);
  assert.match(fish('Speedy', fresh, 'Acanthurus achilles'), /Verify the habitat/);
  assert.equal(fish('Achilles Tang', { ...reef, volumeGallons: 180 }), undefined);
  assert.match(fish('Neon Tetra'), /Freshwater profile/);
  assert.match(fish('Heterocentrotus mamillatus'), /unsuitable/);
  assert.match(fish('Panda Goby'), /Confirm the species/);
  assert.match(fish('Coral Hogfish'), /adults as unsuitable/);
  assert.match(fish('Axilspot Hogfish'), /caution/);
  assert.equal(fish('Ach'), undefined);
  assert.equal(fish('Acropora anthocercis'), undefined);
});

test('equipment rating boundaries, explicit exclusions and model lookup', () => {
  assert.match(gear('Fluval 107'), /10–30 US gal/);
  assert.match(gear('My filter', reef, 'fluval', '107'), /10–30 US gal/);
  assert.match(gear('Fluval 107', { ...reef, volumeGallons: 9 }), /10–30/);
  for (const volumeGallons of [10, 30]) assert.equal(gear('Fluval 107', { ...reef, volumeGallons }), undefined);
  assert.match(gear('Aqueon Pro Adjustable Heater 50W'), /20 US gal/);
  assert.match(gear('EHEIM thermocontrol 100'), /150 L/);
  assert.match(gear('EHEIM powerLED+ marine hybrid 4251032', fresh), /freshwater/);
  assert.equal(gear('EcoTech Marine VorTech MP40 QD'), undefined);
  assert.equal(gear('Workshop pump'), undefined);
});
