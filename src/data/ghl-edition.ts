import type { Hardware } from './catalog';

const product = 'https://www.aquariumcomputer.com/usa/product/';
const device = (model: string, kind: Hardware['kind'], aliases: string, detail: string,
  specification: string, source: string): Hardware => ({
  category: 'equipment', name: 'GHL ' + model, manufacturer: 'GHL', model, kind,
  aliases, detail, source, specification: specification + '\nBattleReef records this device in inventory only.',
});

export const ghl: Hardware[] = [
  device('ProfiLux 4', 'monitor', 'P4 controller pH ORP redox conductivity temperature',
    'Aquarium controller · four measurement modules',
    'Temperature, pH, redox and conductivity inputs. Check the probes included with your kit.',
    product + 'profilux-4/'),
  device('ProfiLux 4e', 'monitor', 'P4e aquarium controller temperature pH redox ORP',
    'Aquarium controller · temperature and pH/ORP',
    'The base controller has a combined pH/ORP input. Verify expansion modules separately.',
    product + 'profilux-4e/'),
  device('Automatic Fish Feeder', 'other', 'Auto Feeder fish food fishfeeder P4',
    'Automatic feeder · ProfiLux accessory',
    'Compatible with ProfiLux 4 and 4e. Each of these controllers supports up to four independently managed feeders.',
    'https://www.aquariumcomputer.com/products/profilux-accessories/automatic-fish-feeder/'),
  device('Doser 2.2 SA', 'doser', 'standalone stand alone four pump dosing',
    'Standalone dosing unit · four pumps',
    'Integrated controller with Wi-Fi and USB. Maximum rated flow 45 mL/min. A flow rating is not a dose.',
    product + 'ghl-doser-2-2-sa/'),
  device('Doser 2.2 EXT', 'doser', 'extension four pump dosing PAB',
    'Extension dosing unit · four pumps',
    'Requires a compatible ProfiLux controller or standalone GHL Doser 2.x. Maximum rated flow 45 mL/min. A flow rating is not a dose.',
    product + 'ghl-doser-2-2-ext/'),
];
