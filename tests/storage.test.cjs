const { test } = require('node:test');
const assert = require('node:assert/strict');
const { DatabaseSync } = require('node:sqlite');
const { migrateDatabase } = require('../src/data/database.ts');
const repo = require('../src/data/repository.ts');

async function database(t, fixture = '') {
  const sqlite = new DatabaseSync(':memory:');
  if (fixture) sqlite.exec(fixture);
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

const { createBackup } = require('../src/services/backup-format.ts');
const { parseAndValidateBackup, restoreBackup, previewBackup } = require('../src/services/data-restore.ts');

test('schema 1 preserves aquarium, manual reading and maintenance history through schema 11', async t => {
  const db = await database(t, `
    CREATE TABLE aquariums(id TEXT PRIMARY KEY, name TEXT,type TEXT,volume_gallons REAL,created_at TEXT);
    CREATE TABLE parameter_readings(id TEXT PRIMARY KEY,aquarium_id TEXT,parameter TEXT,value REAL,unit TEXT,recorded_at TEXT,note TEXT);
    CREATE TABLE maintenance_tasks(id TEXT PRIMARY KEY,aquarium_id TEXT,title TEXT,due_at TEXT,completed_at TEXT,created_at TEXT);
    CREATE TABLE app_preferences(key TEXT PRIMARY KEY,value TEXT);
    INSERT INTO aquariums VALUES('a','Legacy','reef',75,'2026-01-01');
    INSERT INTO parameter_readings VALUES('r','a','ph',8.2,'pH','2026-01-01',NULL);
    INSERT INTO maintenance_tasks VALUES('t','a','Service',NULL,NULL,'2026-01-01');
    PRAGMA user_version=1;`);
  assert.equal((await repo.listAquariums(db))[0].name,'Legacy');
  assert.equal((await repo.listReadings(db,'a'))[0].source,'manual_user');
  assert.equal((await repo.listTasks(db,'a'))[0].recurrence,'none');
  assert.equal((await db.getFirstAsync('PRAGMA user_version')).user_version,11);
  assert.equal((await repo.listTasks(db,'a'))[0].sound,false);
  await require('../src/data/delete-aquarium.ts').deleteAquariumRecords(db,'a');
  assert.equal((await repo.listTasks(db,'a')).length,0);
  assert.equal((await repo.listReadings(db,'a')).length,0);
});

test('schema 9 adds recurring task fields without losing existing completions', async t=>{
  const db=await database(t);
  const {id}=await repo.createAquarium(db,tank);
  const task=await repo.createTask(db,id,{title:'Check',dueAt:null,recurrence:'none'});
  await repo.completeTask(db,task,null);
  await db.execAsync(`DROP INDEX idx_tasks_parent;
    ALTER TABLE maintenance_tasks DROP COLUMN recurrence;
    ALTER TABLE maintenance_tasks DROP COLUMN notification_id;
    ALTER TABLE maintenance_tasks DROP COLUMN parent_task_id;
    PRAGMA user_version=9;`);
  await migrateDatabase(db);
  const [row]=await repo.listTasks(db,id);
  assert.ok(row.completedAt);
  assert.equal(row.notificationId,null);
  assert.equal(await repo.getSelectedAquariumId(db),id);
});

async function archive(db,count,photos) {
  const aquarium=await repo.createAquarium(db,tank);
  for(let i=0;i<count;i++) await repo.createReading(db,aquarium.id,{parameter:'ph',value:8.2,note:null});
  for(let i=0;i<photos;i++) await repo.createPhotoRecord(db,aquarium.id,{
    uri:'file:///test.jpg',storageKey:'test.jpg',mediaState:'managed',caption:null,
    linkedLivestockId:null,viewpoint:null,lightingProfile:null,guidedCapture:false
  });
  return createBackup({aquarium,readings:await repo.listAllReadings(db,aquarium.id),
    photos:await repo.listAllPhotos(db,aquarium.id), tasks:[],livestock:[],equipment:[],
    inventoryEvents:[],targetOverrides:[],husbandryEvents:[]});
}

test('10,000 tests and 1,000 photo records survive export and restore beyond dashboard limits',async t=>{
  const db=await database(t);
  const backup=parseAndValidateBackup(JSON.stringify(await archive(db,10000,1000)));
  const id=await restoreBackup(db,backup);
  assert.notEqual(id,backup.data.aquarium.id);
  assert.equal((await repo.listReadings(db,id)).length,250);
  assert.equal((await repo.listPhotos(db,id)).length,250);
  assert.equal((await repo.listAllReadings(db,id)).length,10000);
  const photos=await repo.listAllPhotos(db,id);
  assert.equal(photos.length,1000);
  assert.ok(photos.every(p=>p.mediaState==='missing'));
  assert.deepEqual(await db.getAllAsync('PRAGMA foreign_key_check'),[]);
});

test('schema 1 archives restore photo metadata and warn when files are unavailable',async t=>{
  const db=await database(t);
  const backup=await archive(db,1,1);
  backup.schemaVersion=1;
  delete backup.media;
  const parsed=parseAndValidateBackup(JSON.stringify(backup));
  assert.equal(previewBackup(parsed).warnings.length,1);
  const id=await restoreBackup(db,parsed);
  assert.equal((await repo.listPhotos(db,id))[0].mediaState,'missing');
});

test('legacy padded sizes normalize, malformed media fails and failed writes clean up',async t=>{
  const db=await database(t);
  const backup=await archive(db,1,1);
  const entry={photoId:backup.data.photos[0].id,storageKey:'p.jpg',mimeType:'image/jpeg',byteLength:3,base64:'YQ=='};
  backup.media=[entry];
  const parse=()=>parseAndValidateBackup(JSON.stringify(backup));
  assert.equal(previewBackup(parse()).mediaBytes,1);
  entry.base64='=YQ=';
  assert.throws(parse,/payload/);
  entry.base64='YQ==';
  const deleted=[];
  const storage={restoreManagedMediaBase64:async()=>({uri:'file:///new.jpg',storageKey:'new.jpg'}),deleteManagedMedia:async uri=>deleted.push(uri)};
  const id=await restoreBackup(db,parse(),storage);
  assert.equal((await repo.listPhotos(db,id))[0].storageKey,'new.jpg');
  await db.execAsync("CREATE TRIGGER reject BEFORE INSERT ON photo_records BEGIN SELECT RAISE(ABORT,'write failure'); END;");
  await assert.rejects(restoreBackup(db,parse(),storage),/write failure/);
  assert.deepEqual(deleted,['file:///new.jpg']);
  assert.equal((await repo.listAquariums(db)).length,2);
});

test('100,000 readings round-trip in order and survive a failed second import', async t => {
  const db = await database(t);
  const backup = parseAndValidateBackup(JSON.stringify(await archive(db, 100000, 0)));
  backup.data.readings.forEach((row, i) => {
    row.value = 7 + (i % 100) / 100;
    row.recordedAt = new Date(1700000000000 + i * 60000).toISOString();
  });
  const started = performance.now();
  const id = await restoreBackup(db, backup);
  t.diagnostic('Restore ms ' + Math.round(performance.now() - started));
  const rows = await repo.listAllReadings(db, id);
  assert.equal(rows.length, 100000);
  for (const [index, row] of rows.entries()) {
    const i = (Date.parse(row.recordedAt) - 1700000000000) / 60000;
    assert.equal(i, rows.length - index - 1);
    assert.equal(row.value, backup.data.readings[i].value);
    assert.equal(row.aquariumId, id);
  }
  const failAt = backup.data.readings[50000].recordedAt;
  await db.execAsync(`CREATE TRIGGER interrupt BEFORE INSERT ON parameter_readings
    WHEN NEW.recorded_at = '${failAt}' BEGIN SELECT RAISE(ABORT,'interrupted'); END;`);
  await assert.rejects(restoreBackup(db, backup), /interrupted/);
  assert.equal((await repo.listAquariums(db)).length, 2);
  assert.equal((await db.getFirstAsync('SELECT count(*) AS n FROM parameter_readings')).n, 200000);
  assert.deepEqual(await db.getAllAsync('PRAGMA foreign_key_check'), []);
});

test('charts isolate tanks and query beyond the latest 250 readings',async t=>{
  const db=await database(t);
  const a=await repo.createAquarium(db,tank);
  const b=await repo.createAquarium(db,tank);
  for(const id of [a.id,b.id]) {
    for(let i=0;i<305;i++) await db.runAsync(
      "INSERT INTO parameter_readings(id,aquarium_id,parameter,value,unit,recorded_at) VALUES (?,?,'ph',8,'pH',?)",
      id+i,id,new Date(Date.UTC(2025,0,i+1)).toISOString());
  }
  const rows=await repo.chartReadings(db,a.id,'ph',0,Date.UTC(2026,0,1));
  assert.equal(rows.length,305);
  assert.ok(rows.every(r=>r.aquariumId===a.id));
  assert.equal((await repo.chartReadings(db,a.id,'ph',Date.UTC(2025,0,1),Date.UTC(2025,0,8))).length,7);
  assert.equal((await repo.chartReadings(db,a.id,'ammonia',0,Date.UTC(2026,0,1))).length,0);
});

const {undoCompletion,canUndo,deleteItem}=require('../src/data/corrections.ts');
const {repairPhotos}=require('../src/services/photo-repair.ts');
const {calculateStabilityScore}=require('../src/domain/stability.ts');

test('undo January reinstates its date and sound, yields February reminder and protects December',async t=>{
  const db=await database(t),{id}=await repo.createAquarium(db,tank);
  const due='2027-01-10T18:00:00.000Z';
  const first=await repo.createTask(db,id,{title:'Change',recurrence:'monthly',dueAt:'2026-12-10T18:00:00.000Z',sound:true});
  const jan=await repo.completeTask(db,first,due);
  const feb=await repo.completeTask(db,jan,'2027-02-10T18:00:00.000Z');
  await repo.setTaskNotificationId(db,feb.id,'next');
  const rows=await repo.listTasks(db,id), prior=rows.find(x=>x.id===first.id),done=rows.find(x=>x.id===jan.id);
  assert.equal(canUndo(prior,rows),false);
  await assert.rejects(undoCompletion(db,prior));
  assert.equal(await undoCompletion(db,done),'next');
  await assert.rejects(undoCompletion(db,done));
  const after=await repo.listTasks(db,id);
  assert.equal(after.length,2);
  assert.equal(after.find(x=>!x.completedAt).dueAt,due);
  assert.equal(after.find(x=>!x.completedAt).sound,true);
  assert.ok(after.find(x=>x.id===first.id).completedAt);
});

test('one loss preserves the surviving fish and deletion retains unlinked photo',async t=>{
  const db=await database(t),{id}=await repo.createAquarium(db,tank);
  const item=await repo.createLivestock(db,id,{name:'Clownfish',kind:'fish',quantity:2,status:'active',acquiredAt:null});
  await repo.updateLivestockStatus(db,item,'deceased','Possible cause of death: unknown',1);
  const fish=await repo.listLivestock(db,id);
  assert.equal(fish.length,2);
  assert.equal(fish.find(x=>x.status==='active').quantity,1);
  assert.match((await repo.listInventoryEvents(db,id))[0].note,/unknown/);
  await repo.createPhotoRecord(db,id,{uri:'file:///test.jpg',storageKey:'photo_test.jpg',mediaState:'managed',linkedLivestockId:item.id,viewpoint:null,lightingProfile:null,caption:null,guidedCapture:false});
  await assert.rejects(deleteItem(db,'wrong','livestock',item.id));
  await deleteItem(db,id,'livestock',item.id);
  assert.equal((await repo.listPhotos(db,id))[0].linkedLivestockId,null);
  const pump=await repo.createEquipment(db,id,{name:'Return',kind:'pump',status:'active',installedAt:null,warrantyEndsAt:null});
  await repo.recordEquipmentService(db,pump,'cleaned');
  await deleteItem(db,id,'equipment',pump.id);
  assert.equal((await repo.listEquipment(db,id)).length,0);
  assert.equal((await repo.listInventoryEvents(db,id)).length,1);
});

test('rebase missing media across sandbox moves then repair a lost file without importing another aquarium',async t=>{
  const db=await database(t),b=await archive(db,0,1),id=b.data.aquarium.id;
  const photo=b.data.photos[0],key='photo_test.jpg';
  photo.storageKey=key;
  await db.runAsync("UPDATE photo_records SET storage_key=?, media_state='missing' WHERE id=?",key,photo.id);
  const store={managedMediaExists:async uri=>uri==='new/'+key,restoreManagedMediaBase64:async()=>({uri:'repaired',storageKey:'restore_test.jpg'})};
  assert.equal(await repairPhotos(db,id,'new',store),1);
  assert.equal((await repo.listPhotos(db,id))[0].uri,'new/'+key);
  b.media=[{photoId:photo.id,storageKey:key,base64:'YQ=='}];
  await assert.rejects(repairPhotos(db,'wrong','moved',store,b));
  assert.equal(await repairPhotos(db,id,'moved',store,b),1);
  assert.equal((await repo.listPhotos(db,id))[0].uri,'repaired');
  assert.equal((await repo.listAquariums(db)).length,1);
});

test('target compliance and 5/9 coverage do not imply stability on one sampling day',()=>{
  const a={...tank,id:'t'},start=Date.parse('2026-12-01T12:00:00Z');
  const sample=day=>Object.entries({temperature:78.8,ph:8.3,ammonia:0,nitrate:0.5,calcium:435}).map(([parameter,value])=>({parameter,value,aquariumId:'t',recordedAt:new Date(start+86400000*day).toISOString()}));
  const measure=rows=>calculateStabilityScore(a,rows,[{aquariumId:'t',parameter:'nitrate',min:0,max:10}],start+86400000*3);
  const one=measure(sample(0));
  assert.equal(one.inRange,5);assert.equal(one.coverage,56);
  assert.equal(measure([...sample(0),...sample(0),...sample(1)]).score,null);
  const rows=[...sample(0),...sample(1),...sample(2)];
  assert.equal(measure(rows).score,100);
  rows[0].value=89;assert.ok(measure(rows).score<100);
  assert.equal(calculateStabilityScore(a,rows,[],start+86400000*40).score,null);
});

test('one-off undo preserves a silent task without a due date', async t => {
  const db = await database(t), { id } = await repo.createAquarium(db, tank);
  const task = await repo.createTask(db, id, { title: 'Inspect', recurrence: 'none', dueAt: null, sound: false });
  await repo.completeTask(db, task, null);
  const [done] = await repo.listTasks(db, id);
  assert.equal(canUndo(done, [done]), true);
  assert.equal(await undoCompletion(db, done), null);
  assert.deepEqual(await repo.listTasks(db, id), [task]);
});

test('daily coverage includes sparse measurements beyond the feed limit', async t => {
  const db = await database(t), { id } = await repo.createAquarium(db, tank);
  await repo.createReading(db,id,{parameter:'ph', value:8.2, recordedAt:new Date(Date.now()-86400000).toISOString()});
  for (let i=0; i<260; i++) await repo.createReading(db,id,{parameter:'temperature',value:78});
  assert.equal((await repo.listReadings(db,id)).some(r=>r.parameter==='ph'),false);
  const days = await repo.listStabilityReadings(db,id);
  assert.ok(days.some(r=>r.parameter==='ph'));
  assert.ok(days.some(r=>r.parameter==='temperature'));
});

test('restore honors a chosen name, protects existing tanks and rejects invalid names', async t => {
  const db = await database(t);
  const backup = await archive(db, 1, 0);
  const original = backup.data.aquarium.name;
  for (const invalid of [' ', 'x', 'a'.repeat(61), original.toUpperCase()]) {
    await assert.rejects(restoreBackup(db, backup, undefined, invalid), /name/);
  }
  const id = await restoreBackup(db, backup, undefined, '  Nursery reef  ');
  assert.equal(backup.data.aquarium.name, original);
  assert.equal((await repo.listAquariums(db)).find(a => a.id === id).name, 'Nursery reef');
  await assert.rejects(restoreBackup(db, backup, undefined, 'nursery REEF'), /already in use/);
  assert.equal((await repo.listAquariums(db)).length, 2);
});

test('restored feeder lifecycle, notes and event history remain independent after restart', async t => {
  const db = await database(t);
  const aquarium = await repo.createAquarium(db, { ...tank, name: 'Isolation Reef', volumeGallons: 250 });
  const original = await repo.createEquipment(db, aquarium.id, {
    name: 'GHL Automatic Fish Feeder', manufacturer: 'GHL', model: 'Automatic Fish Feeder',
    kind: 'other', status: 'active', installedAt: new Date().toISOString(), warrantyEndsAt: null, note: 'Preserve this note',
  });
  const backup = createBackup({ aquarium, equipment: [original], livestock: [], readings: [],
    photos: [], tasks: [], inventoryEvents: [], targetOverrides: [], husbandryEvents: [] });
  const id = await restoreBackup(db, parseAndValidateBackup(JSON.stringify(backup)), undefined, 'Restored Reef');
  const [copy] = await repo.listEquipment(db, id);
  assert.notEqual(copy.id, original.id);
  assert.equal(copy.note, original.note);
  assert.equal(copy.installedAt, original.installedAt);
  await repo.updateEquipmentStatus(db, copy, 'spare');
  await migrateDatabase(db);
  assert.deepEqual((await repo.listEquipment(db, aquarium.id)).map(x => x.status), ['active']);
  assert.deepEqual((await repo.listEquipment(db, id)).map(x => x.status), ['spare']);
  assert.equal((await repo.listInventoryEvents(db, aquarium.id)).length, 0);
  assert.equal((await repo.listInventoryEvents(db, id)).length, 1);
  assert.deepEqual(await db.getAllAsync('PRAGMA foreign_key_check'), []);
});
