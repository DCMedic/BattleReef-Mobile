// Native API contracts under Node. OS prompts and delivery require device testing.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');

function stub(name, exports) {
  const id = require.resolve(name);
  require.cache[id] = { id, filename: id, loaded: true, exports };
}

const platform = { OS: 'android' };
stub('react-native', { Platform: platform });
const calls = [];
let allowed = false;
stub('expo-notifications', {
  setNotificationHandler() {},
  AndroidImportance: { HIGH: 4 },
  SchedulableTriggerInputTypes: { DATE: 'date' },
  setNotificationChannelAsync: async (id) => calls.push(id),
  getPermissionsAsync: async () => ({ status: 'undetermined' }),
  requestPermissionsAsync: async () => {
    calls.push('request');
    return { status: allowed ? 'granted' : 'denied' };
  },
  scheduleNotificationAsync: async (request) => {
    calls.push(request);
    return 'os-id';
  },
  cancelScheduledNotificationAsync: async (id) => calls.push(id),
});
const reminders = require('../src/services/task-reminders.ts');
test('reminders respect denial, create the Android channel first and skip completed or past tasks', async () => {
  const task = {
    id: 't',
    aquariumId: 'a',
    title: 'Check filter',
    dueAt: new Date(Date.now() + 3600000).toISOString(),
  };
  assert.equal(await reminders.scheduleTaskReminder(task), null);
  assert.deepEqual(calls, ['battlereef-reminders-v2-quiet', 'request']);
  allowed = true;
  assert.equal(await reminders.scheduleTaskReminder(task), 'os-id');
  assert.equal(calls.at(-1).trigger.channelId, 'battlereef-reminders-v2-quiet');
  assert.equal(calls.at(-1).content.data.aquariumId, 'a');
  assert.equal(calls.at(-1).content.sound, false);
  await reminders.scheduleTaskReminder({...task, sound:true});
  assert.equal(calls.at(-1).trigger.channelId, 'battlereef-reminders-v2');
  assert.equal(calls.at(-1).content.sound, 'default');
  assert.equal(calls.at(-1).trigger.date.toISOString(), task.dueAt);
  await reminders.cancelTaskReminder('os-id');
  assert.equal(calls.at(-1), 'os-id');
  platform.OS = 'ios';
  calls.length = 0;
  assert.equal(await reminders.scheduleTaskReminder({ ...task, completedAt: task.dueAt }), null);
  assert.equal(await reminders.scheduleTaskReminder({ ...task, dueAt: '2020-01-01' }), null);
  assert.equal(calls.length, 0);
  assert.equal(await reminders.scheduleTaskReminder(task), 'os-id');
  assert.equal(calls[0], 'request');
  assert.equal(calls.at(-1).trigger.channelId, undefined);
  assert.equal(calls.at(-1).content.sound, false);
  await reminders.scheduleTaskReminder({...task,sound:true});
  assert.equal(calls.at(-1).content.sound,'default');
});

test('managed photo survives export and restore byte for byte, including cleanup on failure', async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'reeftest-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  let shared,
    partial = false;
  stub('expo-file-system/legacy', {
    documentDirectory: root + '/',
    cacheDirectory: root + '/',
    EncodingType: { Base64: 'base64', UTF8: 'utf8' },
    makeDirectoryAsync: (uri) => fs.mkdir(uri, { recursive: true }),
    copyAsync: async ({ from, to }) => {
      if (partial) {
        await fs.writeFile(to, 'partial');
        throw Error('device full');
      }
      await fs.copyFile(from, to);
    },
    getInfoAsync: async (uri) =>
      fs.stat(uri).then(
        ({ size }) => ({ exists: true, size }),
        () => ({ exists: false }),
      ),
    deleteAsync: (uri) => fs.rm(uri, { force: true }),
    readAsStringAsync: (uri, { encoding }) => fs.readFile(uri, encoding),
    writeAsStringAsync: async (uri, content, { encoding }) => {
      await fs.writeFile(uri, partial ? content.slice(0, 12) : content, encoding);
      if (partial) throw Error('device full');
    },
  });
  stub('expo-sharing', {
    isAvailableAsync: async () => true,
    shareAsync: async (uri) => {
      shared = await fs.readFile(uri, 'utf8');
    },
  });
  const storage = require('../src/services/media-storage.ts');
  const { exportBackup } = require('../src/services/data-export.ts');
  const { parseAndValidateBackup } = require('../src/services/data-restore.ts');
  const source = path.resolve('assets/brand/app-icon.png');
  const photo = await storage.importPhotoToManagedStorage(source);
  const data = {
    aquarium: { id: 'a', name: 'Lab', createdAt: new Date().toISOString(), volumeGallons: 75, type: 'reef' },
    photos: [{ ...photo, id: 'p', aquariumId: 'a', mediaState: 'managed' }],
    readings: [],
    tasks: [],
    equipment: [],
    livestock: [],
    inventoryEvents: [],
    targetOverrides: [],
    husbandryEvents: [],
  };
  await exportBackup(data);
  assert.equal(parseAndValidateBackup(shared).data.photos[0].uri, '');
  const [entry] = parseAndValidateBackup(shared).media;
  const missing = { ...data.photos[0], uri: path.join(root, 'unavailable.png') };
  assert.equal(await exportBackup({...data, photos: [missing]}), 1);
  assert.equal(parseAndValidateBackup(shared).media.length, 0);
  const restored = await storage.restoreManagedMediaBase64(entry.storageKey, entry.base64);
  assert.deepEqual(await fs.readFile(restored.uri), await fs.readFile(source));
  assert.deepEqual(await fs.readdir(root), ['battlereef-media']);
  const large = path.join(root, "limit.jpg");
  await fs.writeFile(large, "");
  await fs.truncate(large, 20 * 1024 * 1024 + 1);
  await assert.rejects(storage.readManagedMediaBase64(large), /backup limit/);
  await fs.truncate(large, 20 * 1024 * 1024);
  const largeData = { ...data, photos: [{...data.photos[0], uri: large, storageKey: 'large.jpg'}] };
  assert.equal(await exportBackup(largeData), 0);
  const [largeEntry] = parseAndValidateBackup(shared).media;
  const copy = await storage.restoreManagedMediaBase64(largeEntry.storageKey, largeEntry.base64);
  assert.deepEqual(await fs.readFile(copy.uri), await fs.readFile(large));
  await storage.deleteManagedMedia(copy.uri);
  const items = Array.from({length: 6}, (_, index) => ({...data.photos[0], uri: large, id: String(index)}));
  await assert.rejects(exportBackup({...data, photos: items}), /100 MB backup limit/);
  await fs.rm(large);
  partial = true;
  await assert.rejects(storage.importPhotoToManagedStorage(source), /device full/);
  await assert.rejects(storage.restoreManagedMediaBase64(entry.storageKey, entry.base64), /device full/);
  assert.equal((await fs.readdir(path.dirname(photo.uri))).length, 2);
  await assert.rejects(exportBackup(data), /device full/);
  assert.deepEqual(await fs.readdir(root), ['battlereef-media']);
});
