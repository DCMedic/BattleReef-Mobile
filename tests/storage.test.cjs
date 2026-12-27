const { test } = require('node:test');
const assert = require('node:assert/strict');
const { DatabaseSync } = require('node:sqlite');
const { migrateDatabase } = require('../src/data/database.ts');
const repo = require('../src/data/repository.ts');

async function database(t) {
  const sqlite = new DatabaseSync(':memory:');
  t.after(() => sqlite.close());
  const db = {
    execAsync: async sql => sqlite.exec(sql),
    runAsync: async (sql, ...args) => sqlite.prepare(sql).run(...args),
    getFirstAsync: async (sql, ...args) => sqlite.prepare(sql).get(...args),
    getAllAsync: async (sql, ...args) => sqlite.prepare(sql).all(...args),
    withTransactionAsync: async work => {
      sqlite.exec('BEGIN');
      try {
        await work();
        sqlite.exec('COMMIT');
      } catch (error) {
        sqlite.exec('ROLLBACK');
        throw error;
      }
    },
  };
  await migrateDatabase(db);
  return db;
}

const tank = { name: 'Reef', type: 'reef', volumeGallons: 75 };

test('creation selects the new profile and isolates readings on restart', async t => {
  const db = await database(t);
  const first = await repo.createAquarium(db, tank);
  await repo.createReading(db, first.id, { parameter: 'ph', value: 8.2, note: null });
  const second = await repo.createAquarium(db, { ...tank, name: 'Second' });
  await migrateDatabase(db);
  assert.equal(await repo.getSelectedAquariumId(db), second.id);
  assert.equal((await repo.listReadings(db, first.id))[0].value, 8.2);
  assert.deepEqual(await repo.listReadings(db, second.id), []);
});

test('a failed preference write rolls back aquarium creation', async t => {
  const db = await database(t);
  await db.execAsync("CREATE TRIGGER fail BEFORE INSERT ON app_preferences BEGIN SELECT RAISE(ABORT, 'test failure'); END;");
  await assert.rejects(repo.createAquarium(db, tank), /test failure/);
  assert.deepEqual(await repo.listAquariums(db), []);
});

test('repeated completion creates only one successor and cannot reopen history', async t => {
  const db = await database(t);
  const { id } = await repo.createAquarium(db, tank);
  const task = await repo.createTask(db, id, { title: 'Filter', recurrence: 'weekly', dueAt: '2027-01-01T12:00:00Z' });
  const next = '2027-01-08T12:00:00Z';
  assert.ok(await repo.completeTask(db, task, next));
  assert.equal(await repo.completeTask(db, task, next), null);
  const rows = await repo.listTasks(db, id);
  assert.equal(rows.length, 2);
  assert.equal(rows[0].parentTaskId, task.id);
  assert.equal(await repo.reopenTask(db, rows[1]), false);
});

test('one-time tasks reopen once per completion', async t => {
  const db = await database(t);
  const { id } = await repo.createAquarium(db, tank);
  const task = await repo.createTask(db, id, { title: 'Inspect', recurrence: 'none', dueAt: null });
  await repo.completeTask(db, task, null);
  const [done] = await repo.listTasks(db, id);
  assert.equal(await repo.reopenTask(db, done), true);
  assert.equal(await repo.reopenTask(db, done), false);
});

test('a newer schema is preserved', async t => {
  const db = await database(t);
  await db.execAsync('PRAGMA user_version = 99');
  await assert.rejects(migrateDatabase(db), /newer version/);
  assert.equal((await db.getFirstAsync('PRAGMA user_version')).user_version, 99);
});

test('inventory history and targets stay with their aquarium', async t => {
  const db = await database(t);
  const { id } = await repo.createAquarium(db, tank);
  const fish = await repo.createLivestock(db, id, { name: 'Clownfish', kind: 'fish', quantity: 1, status: 'active', acquiredAt: null });
  await repo.updateLivestockStatus(db, fish, 'quarantine');
  const pump = await repo.createEquipment(db, id, { name: 'Return', kind: 'pump', status: 'active', installedAt: null, warrantyEndsAt: null });
  await repo.recordEquipmentService(db, pump, 'Cleaned');
  assert.equal((await repo.listInventoryEvents(db, id)).length, 2);
  await repo.saveTargetOverride(db, id, 'ph', 8, 8.3);
  await assert.rejects(repo.saveTargetOverride(db, id, 'ph', 9, 8));
  assert.equal((await repo.listTargetOverrides(db, id))[0].min, 8);
  assert.deepEqual(await db.getAllAsync('PRAGMA foreign_key_check'), []);
});
