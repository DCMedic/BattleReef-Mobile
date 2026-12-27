require("./check-tv-runtime.cjs");
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const target = path.join(root, '.tv-build');
fs.mkdirSync(target, { recursive: true });
for (const file of [
  'assets',
  'tv',
  'src/domain',
  'src/data',
  'src/constants',
  'metro.config.js',
  'tsconfig.json',
]) {
  fs.cpSync(path.join(root, file), path.join(target, file), { recursive: true });
}
const source = require('../package.json');
const { expo } = require('../app.json');
const write = (name, data) => fs.writeFileSync(path.join(target, name), JSON.stringify(data, null, 2) + '\n');
const dependencies = Object.fromEntries(
  ['expo', 'expo-sqlite', 'expo-system-ui', 'react', 'react-dom', 'react-native-web'].map((k) => [
    k,
    source.dependencies[k],
  ]),
);
dependencies['react-native'] = 'npm:react-native-tvos@0.88.2-0';
write('package.json', {
  name: 'battlereef-tv',
  private: true,
  version: source.version,
  main: 'tv/entry.js',
  dependencies,
  overrides: { ...source.overrides, 'react-native': '$react-native' },
  devDependencies: {
    '@react-native-tvos/config-tv': source.devDependencies['@react-native-tvos/config-tv'],
    typescript: source.devDependencies.typescript,
    '@types/react': source.devDependencies['@types/react'],
  },
  expo: { install: { exclude: ['react-native'] } },
});
write('app.json', {
  expo: {
    name: 'BattleReef TV',
    slug: 'battlereef-tv',
    version: source.version,
    orientation: 'landscape',
    userInterfaceStyle: 'dark',
    ios: { ...expo.ios, bundleIdentifier: 'com.battlereef.mobile.tv' },
    android: { ...expo.android, package: 'com.battlereef.mobile.tv' },
    plugins: ['expo-sqlite', ['@react-native-tvos/config-tv', { isTV: true }]],
  },
});
write('eas.json', {
  build: { preview: { distribution: 'internal', env: { EXPO_TV: '1' }, android: { buildType: 'apk' } } },
});
if (fs.existsSync(path.join(root, 'tv/package-lock.json')))
  fs.copyFileSync(path.join(root, 'tv/package-lock.json'), path.join(target, 'package-lock.json'));
