// Derive platform-required sizes from the official icon without changing its proportions.
const path = require('node:path');
const fs = require('node:fs');
const Jimp = require('jimp-compact');
const sizes = {
  icon: [1280, 768], iconSmall: [400, 240], iconSmall2x: [800, 480],
  topShelf: [1920, 720], topShelf2x: [3840, 1440],
  topShelfWide: [2320, 720], topShelfWide2x: [4640, 1440],
  banner: [320, 180],
};

async function generate() {
  const root = path.resolve(__dirname, '..', '.tv-build');
  const icon = await Jimp.read(path.join(root, 'assets/brand/app-icon.png'));
  const config = require(path.join(root, 'app.json'));
  const options = config.expo.plugins.find(([name]) => name === '@react-native-tvos/config-tv')[1];
  options.appleTVImages = {};
  options.androidTVIcon = './assets/brand/app-icon.png';
  for (const [name, [width, height]] of Object.entries(sizes)) {
    const file = './assets/brand/tv-' + name + '.png';
    const side = Math.floor(height * 0.86);
    const canvas = new Jimp(width, height, (icon.getPixelColor(0, 0) | 255) >>> 0);
    canvas.composite(icon.clone().resize(side, side), Math.floor((width - side)/2), Math.floor((height - side)/2));
    await canvas.writeAsync(path.join(root, file));
    if (name === 'banner') options.androidTVBanner = file;
    else options.appleTVImages[name] = file;
  }
  fs.writeFileSync(path.join(root,'app.json'), JSON.stringify(config,null,2)+'\n');
}
generate().catch(error => { console.error(error); process.exitCode = 1; });
