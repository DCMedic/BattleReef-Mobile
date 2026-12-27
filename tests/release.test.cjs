const { test } = require('node:test');
const assert = require('node:assert/strict');
const { expo } = require('../app.json');
const { cli, build, submit } = require('../eas.json');

test('mobile targets the verified BattleReef project and matching native versions', () => {
  assert.equal(expo.owner, 'battlereef-ltd');
  assert.equal(expo.slug, 'battlereef-application');
  assert.equal(expo.extra.eas.projectId, '44368162-0f4c-4d32-bc58-cd8e640766d1');
  assert.equal(expo.version, require('../package.json').version);
  assert.equal(expo.ios.bundleIdentifier, 'com.battlereef.mobile');
  assert.equal(expo.android.package, expo.ios.bundleIdentifier);
  assert.equal(expo.ios.supportsTablet, true);
  assert.match(expo.ios.buildNumber, /^[1-9]\d*$/);
  assert.equal(String(expo.android.versionCode), expo.ios.buildNumber);
});

test('simulator, ad hoc and internal store builds remain distinct', () => {
  assert.equal(cli.requireCommit, true);
  assert.equal(cli.appVersionSource, 'local');
  assert.equal(build.simulator.ios.simulator, true);
  assert.equal(build.preview.distribution, 'internal');
  assert.equal(build.preview.android.buildType, 'apk');
  assert.equal(build.internalStore.distribution, 'store');
  assert.equal(build.internalStore.android.buildType, 'app-bundle');
  assert.equal(build.internalStore.autoIncrement, false);
  for (const profile of [build.preview, build.internalStore]) {
    assert.equal(profile.ios.buildConfiguration, 'Release');
    assert.equal(profile.ios.simulator ?? false, false);
  }
  assert.equal(submit.production.android.track, 'internal');
  assert.equal(submit.production.android.releaseStatus, 'draft');
});

test('local beta retains privacy and permission restrictions', () => {
  const privacy = expo.ios.privacyManifests;
  assert.equal(privacy.NSPrivacyTracking, false);
  assert.deepEqual(privacy.NSPrivacyTrackingDomains, []);
  assert.deepEqual(privacy.NSPrivacyCollectedDataTypes, []);
  const picker = expo.plugins.find(plugin => Array.isArray(plugin) && plugin[0] === 'expo-image-picker');
  assert.equal(picker[1].microphonePermission, false);
  for (const name of ['RECORD_AUDIO', 'SYSTEM_ALERT_WINDOW', 'READ_EXTERNAL_STORAGE', 'WRITE_EXTERNAL_STORAGE']) {
    assert.ok(expo.android.blockedPermissions.includes('android.permission.' + name), name);
  }
});
