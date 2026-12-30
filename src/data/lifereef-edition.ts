// LifeReef model-specific data, manufacturer product page reviewed 2026-12-30.
// Keep the published ratings separate from pump flow, dimensions and options.
import type { Hardware } from './catalog';

const source = 'https://www.lifereef.com/venturi.html';
const models = [
  ["SVS2-24","In-sump","up to 250 US gal","Height · 22.5 in\nFootprint · 8 × 12 in (8 × 10 in with custom fitting)\nSump water depth · up to 9 in"],
  ["VS2-24","External","up to 250 US gal","Height · 22.5 in\nFootprint · 7 × 18 in with pump; alternative 10.5 × 10.5 in\nSump water depth · up to 9 in"],
  ["HVS2-24","Hang-on","up to 250 US gal","Rim space · 6.5 in\nRear clearance · 7 in\nHeight above rim · 17 in\nRemovable mounting bracket"],
  ["VS3-24","External","up to 250 US gal","Height · 22.5 in\nFootprint · 9 × 12 in; base 6.5 × 6.5 in\nSump water depth · up to 9 in"],
  ["SVS3-24","In-sump","up to 250 US gal","Height · 22.5 in\nFootprint · 9 × 12 in; base 6.5 × 6.5 in\nSump water depth · up to 9 in"],
  ["HVS3-24","Hang-on","up to 250 US gal","Rim space · 6.5 in\nRear clearance · 8 in\nHeight above rim · 17 in\nRemovable mounting bracket"],
  ["VS3-30","External","250–400 US gal","Footprint · 9 × 12 in; base 6.5 × 6.5 in\nSump water depth · up to 16 in"],
  ["SVS3-30","In-sump","250–400 US gal","Footprint · 9 × 12 in; base 6.5 × 6.5 in\nSump water depth · up to 16 in"],
  ["VS3-36","External","400–600 US gal","Footprint · 9 × 12 in; base 6.5 × 6.5 in\nSump water depth · up to 22 in"],
  ["SVS3-36","In-sump","400–600 US gal","Footprint · 9 × 12 in; base 6.5 × 6.5 in\nSump water depth · up to 22 in"],
  ["VS3-48","Large-system","500 US gal (nominal)","Height · 48 in\nFootprint · 12 × 19 in; 12 × 12 in with vertical venturi mounting\nSump depth · consult manufacturer above 30 in\nCollection cup · 8 in diameter; Mazzei venturi standard"],
  ["VS3-60","Large-system","700 US gal (nominal)","Height · 60 in\nFootprint · 12 × 19 in; 12 × 12 in with vertical venturi mounting\nSump depth · consult manufacturer above 42 in\nCollection cup · 8 in diameter; Mazzei venturi standard"],
  ["VS3-72","Large-system","1500+ US gal (manufacturer rating)","Height · 72 in\nFootprint · 12 × 19 in; 12 × 12 in with vertical venturi mounting\nSump depth · consult manufacturer above 54 in\nCollection cup · 8 in diameter; Mazzei venturi standard"],
  ["Shorty 20","In-sump configurable variant","","Height · 20 in; allow additional space to remove cup\nSpecific volume, pump and footprint not stated; confirm with manufacturer."],
] as const;

export const lifereef: Hardware[] = models.map(([model, setup, rating, dimensions]) => {
  const shorty = model === 'Shorty 20';
  const flanged = model.includes('VS3-');
  const tall = setup === 'Large-system';
  const compact = model.endsWith('-24');
  const specification = [
    'Aquarium Type · Saltwater',
    ...(rating ? ['Manufacturer system rating · ' + rating] : []),
    ...(!shorty ? [
      'Minimum pump rating · ' + (compact ? '900' : '1100') + ' US gal/h',
      ...(compact ? ['The model table lists 900 US gal/h; general guidance lists 1000 US gal/h for the smallest model. Confirm pump selection with LifeReef.'] : []),
    ] : []),
    dimensions,
    ...(shorty ? [] : [flanged ? 'Flanged body; accepts height extensions.' : 'Non-flanged body.']),
    ...(tall ? ['Installation · conventional, counter-current or recirculating; confirm plumbing and fit.'] : []),
    ...(shorty ? [] : ['Confirm delivered pump flow, clearance, and rating for the actual bioload.']),
  ].join('\n');
  return {
    category: 'equipment',
    name: 'LifeReef ' + model,
    manufacturer: 'LifeReef',
    model,
    kind: 'filtration',
    detail: 'Venturi protein skimmer · ' + setup,
    aliases: 'protein skimmer venturi foam fractionator ' + setup + (shorty ? ' SVS2-24 shorty 20 compact' : ''),
    source,
    specification,
  };
});
