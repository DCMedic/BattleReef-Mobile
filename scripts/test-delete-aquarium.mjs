import { DatabaseSync } from 'node:sqlite';
import assert from 'node:assert/strict';
import { migrateDatabase } from '../src/data/database.ts';
import { deleteAquariumRecords } from '../src/data/delete-aquarium.ts';

const sql = new DatabaseSync(':memory:');
const db = {
  execAsync: s => sql.exec(s),
  runAsync: (s,...args) => sql.prepare(s).run(...args),
  getFirstAsync: (s,...args) => sql.prepare(s).get(...args),
  getAllAsync: (s,...args) => sql.prepare(s).all(...args),
  async withTransactionAsync(fn) {
    sql.exec('BEGIN');
    try { await fn(); sql.exec('COMMIT'); }
    catch (e) { sql.exec('ROLLBACK'); throw e; }
  },
};
await migrateDatabase(db);
for (const id of ['a','b']) {
  db.runAsync("INSERT INTO aquariums VALUES (?, 'Same', 'reef', 10, '2026')", id);
  db.runAsync("INSERT INTO maintenance_tasks(id,aquarium_id,title,created_at,notification_id) VALUES (?,?,'task','today',?)",id,id,id);
  db.runAsync("INSERT INTO photo_records(id,aquarium_id,uri,captured_at,created_at,media_state,storage_key) VALUES (?,?,?,'today','today','managed',?)",id,id,id,id);
  db.runAsync("INSERT INTO parameter_readings(id,aquarium_id,parameter,value,unit,recorded_at) VALUES (?,?,'ph',8,'pH','today')",id,id);
}
sql.exec("INSERT INTO app_preferences VALUES ('selectedAquariumId','a')");
const count = table => db.getFirstAsync('SELECT count(*) AS n FROM '+table).n;
await assert.rejects(deleteAquariumRecords(db,'b'), /Selection/);
sql.exec("CREATE TRIGGER abort_test BEFORE DELETE ON app_preferences BEGIN SELECT RAISE(ABORT,'stop'); END");
await assert.rejects(deleteAquariumRecords(db,'a'), /stop/);
assert.equal(count('parameter_readings'),2);
sql.exec("DROP TRIGGER abort_test");
const result = await deleteAquariumRecords(db,'a');
assert.deepEqual(result.reminders.map(r=>r.notification_id),['a']);
assert.deepEqual(result.images.map(r=>r.uri),['a']);
assert.equal(db.getFirstAsync('SELECT value FROM app_preferences').value,'b');
for (const t of ['maintenance_tasks','parameter_readings','photo_records']) {
  assert.equal(count(t),1);
  assert.equal(db.getFirstAsync('SELECT aquarium_id FROM '+t).aquarium_id,'b');
}
await deleteAquariumRecords(db,'b');
assert.equal(count('aquariums'),0);
assert.equal(count('app_preferences'),0);
assert.deepEqual(db.getAllAsync('PRAGMA foreign_key_check'),[]);
console.log('PASS');
