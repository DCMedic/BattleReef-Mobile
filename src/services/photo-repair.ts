import type { SQLiteDatabase } from 'expo-sqlite';
import type { BattleReefBackup } from './backup-format';

type Storage = Pick<
  typeof import('./media-storage'),
  'managedMediaExists' | 'restoreManagedMediaBase64' | 'deleteManagedMedia'
>;
type Row = { id: string; uri: string; storage_key: string; media_state: string };
export async function repairPhotos(
  db: SQLiteDatabase,
  tank: string,
  root: string,
  storage: Storage,
  backup?: BattleReefBackup,
) {
  if (backup && backup.data.aquarium.id !== tank) throw Error('Choose the original aquarium for this backup.');
  const rows = await db.getAllAsync<Row>(
    'SELECT id,uri,storage_key,media_state FROM photo_records WHERE aquarium_id=? AND storage_key IS NOT NULL',
    tank,
  );
  let count = 0;
  for (const row of rows) {
    const key = row.storage_key;
    if (!/^(photo|restore)_[a-zA-Z0-9._-]+$/.test(key)) continue;
    const path = root + '/' + key;
    if (!backup && path === row.uri && row.media_state === 'managed') continue;
    let file = { uri: path, storageKey: key };
    let copied = false;
    if (!(await storage.managedMediaExists(path))) {
      const entry = backup?.media?.find((m) => m.photoId === row.id && m.storageKey === key);
      if (
        !entry ||
        !backup?.data.photos.some((p) => p.id === row.id && p.storageKey === key && p.aquariumId === tank)
      )
        continue;
      file = await storage.restoreManagedMediaBase64(key, entry.base64);
      copied = true;
    } else if (row.uri === path && row.media_state === 'managed') continue;
    try {
      const result = await db.runAsync(
        "UPDATE photo_records SET uri=?, storage_key=?, media_state='managed' WHERE aquarium_id=? AND id=? AND storage_key=? AND uri=?",
        file.uri,
        file.storageKey,
        tank,
        row.id,
        key,
        row.uri,
      );
      if (result.changes !== 1) throw Error('Photo changed during repair.');
      count++;
    } catch (error) {
      if (copied) await storage.deleteManagedMedia(file.uri);
      throw error;
    }
  }
  return count;
}
