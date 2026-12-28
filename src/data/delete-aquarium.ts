import type { SQLiteDatabase } from 'expo-sqlite';

// Collect only unshared resources. Never touch the filesystem or OS before commit.
export async function deleteAquariumRecords(db: SQLiteDatabase, id: string) {
  let reminders: { notification_id: string }[] = [];
  let images: { uri: string; storage_key: string }[] = [];
  await db.withTransactionAsync(async () => {
    const fk = await db.getFirstAsync<{ foreign_keys: number }>('PRAGMA foreign_keys');
    if (!fk?.foreign_keys) throw new Error('Cannot safely remove related records.');
    const current = await db.getFirstAsync<{ value: string }>(
      "SELECT value FROM app_preferences WHERE key = 'selectedAquariumId'",
    );
    if (current && current.value !== id) throw new Error('Selection changed.');
    reminders = await db.getAllAsync<{ notification_id: string }>(
      `SELECT DISTINCT notification_id FROM maintenance_tasks t
       WHERE aquarium_id = ? AND notification_id IS NOT NULL AND NOT EXISTS (
         SELECT 1 FROM maintenance_tasks other WHERE other.aquarium_id <> t.aquarium_id
         AND other.notification_id = t.notification_id)`, id,
    );
    images = await db.getAllAsync<{ uri: string; storage_key: string }>(
      `SELECT DISTINCT uri, storage_key FROM photo_records p
       WHERE aquarium_id = ? AND media_state = 'managed' AND storage_key IS NOT NULL
       AND NOT EXISTS (SELECT 1 FROM photo_records other WHERE other.aquarium_id <> p.aquarium_id
         AND (other.uri = p.uri OR other.storage_key = p.storage_key))`, id,
    );
    // Some upgraded installations predate foreign-key cascades.
    for (const table of ['photo_records', 'inventory_events', 'livestock', 'equipment', 'husbandry_events',
      'maintenance_tasks', 'target_overrides', 'parameter_readings']) {
      await db.runAsync(`DELETE FROM ${table} WHERE aquarium_id = ?`, id);
    }
    const result = await db.runAsync('DELETE FROM aquariums WHERE id = ?', id);
    if (result.changes !== 1) throw new Error('Aquarium no longer available.');
    await db.runAsync("DELETE FROM app_preferences WHERE key = 'selectedAquariumId'");
    await db.runAsync(
      `INSERT INTO app_preferences (key, value)
       SELECT 'selectedAquariumId', id FROM aquariums ORDER BY created_at DESC, id LIMIT 1`,
    );
  });
  return { reminders, images };
}
