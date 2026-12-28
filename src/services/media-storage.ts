import * as FileSystem from 'expo-file-system/legacy';

import { MAX_BACKUP_MEDIA_FILE_BYTES } from './backup-format';

export type ManagedMedia = {
  uri: string;
  storageKey: string;
};

const ROOT_DIRECTORY = `${FileSystem.documentDirectory ?? ''}battlereef-media`;

function extensionFromUri(uri: string) {
  const clean = uri.split('?')[0] ?? uri;
  const match = clean.match(/\.([a-zA-Z0-9]{2,5})$/);
  return match?.[1]?.toLowerCase() ?? 'jpg';
}

export async function importPhotoToManagedStorage(sourceUri: string): Promise<ManagedMedia> {
  if (!FileSystem.documentDirectory) {
    throw new Error('Managed media storage is unavailable on this platform.');
  }

  await FileSystem.makeDirectoryAsync(ROOT_DIRECTORY, { intermediates: true });

  const storageKey = `photo_${Date.now()}_${Math.random().toString(36).slice(2, 10)}.${extensionFromUri(sourceUri)}`;
  const destination = `${ROOT_DIRECTORY}/${storageKey}`;

  try {
    await FileSystem.copyAsync({ from: sourceUri, to: destination });
  } catch (error) {
    await deleteManagedMedia(destination);
    throw error;
  }

  return { uri: destination, storageKey };
}

export async function managedMediaExists(uri: string) {
  try {
    const info = await FileSystem.getInfoAsync(uri);
    return info.exists;
  } catch {
    return false;
  }
}

export async function deleteManagedMedia(uri: string) {
  try {
    const info = await FileSystem.getInfoAsync(uri);
    if (info.exists) {
      await FileSystem.deleteAsync(uri, { idempotent: true });
    }
  } catch {
    // Best-effort cleanup. Database state remains authoritative.
  }
}


export async function readManagedMediaBase64(uri: string) {
  const info = await FileSystem.getInfoAsync(uri);
  if (!info.exists) throw new Error('Managed photo file is missing.');
  if (info.size > MAX_BACKUP_MEDIA_FILE_BYTES) throw new Error('A photo exceeds the 20 MB backup limit.');
  const base64 = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
  return { base64, byteLength: Math.floor((base64.length * 3) / 4) - (base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0) };
}

export async function restoreManagedMediaBase64(storageKey: string, base64: string): Promise<ManagedMedia> {
  if (!FileSystem.documentDirectory) {
    throw new Error('Managed media storage is unavailable on this platform.');
  }
  if (!storageKey || !/^[a-zA-Z0-9._-]+$/.test(storageKey)) {
    throw new Error('Backup media storage key is invalid.');
  }
  if (!base64 || !/^[A-Za-z0-9+/=\r\n]+$/.test(base64)) {
    throw new Error('Backup media payload is invalid.');
  }

  await FileSystem.makeDirectoryAsync(ROOT_DIRECTORY, { intermediates: true });

  const restoredKey = `restore_${Date.now()}_${Math.random().toString(36).slice(2, 8)}_${storageKey}`;
  const destination = `${ROOT_DIRECTORY}/${restoredKey}`;
  try {
    await FileSystem.writeAsStringAsync(destination, base64, { encoding: FileSystem.EncodingType.Base64 });
    const info = await FileSystem.getInfoAsync(destination);
    const expected = Math.floor(base64.replace(/[=\r\n]/g, '').length * 3 / 4);
    if (!info.exists || info.size !== expected) throw new Error('Restored media file could not be verified.');
    return { uri: destination, storageKey: restoredKey };
  } catch (error) {
    await deleteManagedMedia(destination);
    throw error;
  }
}

export async function deleteAquariumImage(uri: string, key: string) {
  if (/^(photo|restore)_[a-zA-Z0-9._-]+$/.test(key) && uri === `${ROOT_DIRECTORY}/${key}`) {
    await deleteManagedMedia(uri);
  }
}

export async function reconnectPhotos(db: import('expo-sqlite').SQLiteDatabase, id: string, backup?: import('./backup-format').BattleReefBackup) {
  if (!FileSystem.documentDirectory) return 0;
  const { repairPhotos } = await import('./photo-repair');
  return repairPhotos(db,id,ROOT_DIRECTORY,{managedMediaExists,restoreManagedMediaBase64,deleteManagedMedia},backup);
}
