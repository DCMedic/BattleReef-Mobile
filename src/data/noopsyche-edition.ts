// Model-specific NooPsyche lighting evidence, reviewed 2026-12-30.
// The storefront's V3 page currently describes the newer IV fixture. Do not
// assign its specifications to either legacy V3 model or create a duplicate IV.
import type { Hardware } from './catalog';

const manufacturer = 'NooPsyche';
const safety = 'Install above the water; avoid immersion and direct spray. Acclimate corals gradually and measure PAR at coral placement.';
const fixture = (model: string, detail: string, aliases: string, source: string,
  manufacturerSource: string, specifications: string[]): Hardware => ({
  category: 'equipment',
  name: manufacturer + ' ' + model,
  manufacturer,
  model,
  kind: 'lighting',
  detail,
  aliases,
  source,
  manufacturerSource,
  specification: ['Aquarium Type · Saltwater', ...specifications, safety].join('\n'),
});

export const noopsyche: Hardware[] = [
  fixture('K7 PRO IV', 'LED reef light · 100 W advertised', 'K7 V4 K7 Pro 4 K7 IV 100W coral reef light',
    'https://noopsychereeflight.com/products/noopsyche-k7-v4-saltwater-led-reef-coral-light',
    'https://cdn.shopify.com/s/files/1/0589/3600/0692/files/k7_pro_IV_operation_Manual.pdf?v=1789896037',
    [
      'Power · 100 W (storefront rating)',
      'Fixture input · DC 24 V, 4 A (operation guide); use the specified adapter.',
      'Adapter AC input listed by storefront · 100–240 V, 50/60 Hz, 2.5 A',
      'Fixture dimensions · 212 × 127 × 31 mm (operation guide)',
      'Fixture mass · 0.78 kg (operation guide)',
      'Spectrum · 380–780 nm; 6 independently controlled channels (manufacturer product center)',
      'Beam angle · approximately 90°',
      'Typical coverage · 24 × 22 in (manufacturer guidance; depends on installation and coral needs)',
      'Recommended mounting height · 8–12 in above water',
      'Control · Noo-Psyche app, direct AP connection only for PRO IV per operation guide; manual/automatic modes, programmable ramps and multi-fixture synchronization.',
      'Warranty · 1 year, subject to manufacturer terms.',
      'The kit and bare-fixture listings refer to this generation; verify included adapter and mounting hardware when ordering.',
    ]),
  fixture('K7 PRO III', 'Legacy LED reef light · 140 W', 'K7 V3 140W K7 Pro 3 K7 III K7 Pro V3 coral reef light',
    'https://manuals.plus/noopsyche/k7-pro-iii-standard-kit-manual.pdf#page=7',
    'https://noopsychereeflight.com/',
    [
      'Power · 140 W (PRO III user guide)',
      'AC input listed in guide · 100–240 V, 50/60 Hz, 3 A',
      'Fixture dimensions · 212 × 127 × 31 mm',
      'Fixture mass · 0.78 kg',
      'Control · app-enabled revision supports scheduling; earlier K7 V3 units use a separate controller. Check the actual unit revision.',
      'Warranty · 1 year in the cited user guide; verify original purchase terms.',
      'Discontinued generation, succeeded by PRO IV. Current V3 storefront description identifies IV and its 100 W rating; those are not PRO III specifications.',
    ]),
  fixture('K7 V3 75W', 'Legacy LED reef light · 75 W', 'K7 V3 75 W K7 III 75 watt coral reef light',
    'https://www.reef2reef.com/threads/coral-reef-light-sale-noopsyche-k7-v3-75w.855759/',
    'https://noopsychereeflight.com/pages/operation-guide',
    [
      'Power · 75 W (2021 vendor announcement)',
      'Beam angle · 90° (vendor announcement)',
      'Control · V3 operation guide describes manual and automatic operation with a separate controller; confirm revision.',
      'Legacy model; electrical ratings, fixture dimensions, warranty and recommended coverage are not established by the cited model-specific announcement. Verify the unit label.',
    ]),
  fixture('K7 Mini', 'Compact LED reef light · 60 W', 'K7 Mini 60W K7 mini 60 W K7mini nano reef light',
    'https://manuals.plus/m/3d034ad5f5b4022656d0f845b3b5cffa14d40ddbb9adef940af53ecc8d8e246c',
    'https://noopsychereeflight.com/products/k7-mini-led-light-shade-diffuser?variant=50458172784919',
    [
      'Power · 60 W (K7 Mini operation guide)',
      'AC input listed in guide · 100–240 V, 50/60 Hz, 1.5 A',
      'Fixture dimensions · 116 × 55 mm',
      'Fixture mass · 0.35 kg',
      'Control · Noo-Psyche app, direct AP or separate 2.4 GHz LAN per Mini guide; manual and scheduled operation.',
      'Warranty · 1 year in the cited guide; verify original purchase terms.',
      'Supported accessory listings identify the Mini, but the current storefront does not separately list the fixture. Do not mistake its shade or diffuser for a light.',
    ]),
];
