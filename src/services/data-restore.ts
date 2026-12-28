import type { SQLiteDatabase } from 'expo-sqlite';

import { aquariumTypes, parameterCatalog, taskRecurrences } from '@/domain/models';
import { BACKUP_SCHEMA_VERSION, MAX_BACKUP_MEDIA_FILE_BYTES, MAX_BACKUP_MEDIA_TOTAL_BYTES, type BattleReefBackup, type BackupMediaEntry } from './backup-format';
import type { ManagedMedia } from '@/services/media-storage';

export type RestorePreview = {
  aquariumName: string;
  exportedAt: string;
  schemaVersion: number;
  counts: {
    readings: number;
    tasks: number;
    husbandryEvents: number;
    livestock: number;
    equipment: number;
    inventoryEvents: number;
    targetOverrides: number;
    photos: number;
  };
  mediaFiles: number;
  mediaBytes: number;
  warnings: string[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function requireArray(value: unknown, name: string): unknown[] {
  if (!Array.isArray(value)) throw new Error(`Backup field "${name}" is missing or invalid.`);
  return value;
}

export function parseAndValidateBackup(raw: string): BattleReefBackup {
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    throw new Error('This file is not valid JSON.');
  }

  if (!isRecord(value)) throw new Error('Backup root is invalid.');
  if (value.format !== 'battlereef-backup') throw new Error('This is not a BattleReef backup archive.');
  if (value.app !== 'BattleReef Mobile') throw new Error('Backup application identity is invalid.');
  if (value.scope !== 'aquarium') throw new Error('Only aquarium-scoped backups are supported.');
  if (typeof value.schemaVersion !== 'number' || !Number.isInteger(value.schemaVersion)) throw new Error('Backup schema version is invalid.');
  if (value.schemaVersion > BACKUP_SCHEMA_VERSION) throw new Error(`This backup uses schema v${value.schemaVersion}, newer than this app supports (v${BACKUP_SCHEMA_VERSION}).`);
  if (value.schemaVersion < 1) throw new Error('Backup schema version is unsupported.');
  if (!isString(value.exportedAt) || Number.isNaN(Date.parse(value.exportedAt))) throw new Error('Backup export timestamp is invalid.');
  if (!isRecord(value.data)) throw new Error('Backup data payload is missing.');
  if (!isRecord(value.data.aquarium)) throw new Error('Backup aquarium record is missing.');

  const aquarium = value.data.aquarium;
  if (!isString(aquarium.id) || !isString(aquarium.name) || aquarium.name.trim().length < 2) throw new Error('Backup aquarium identity is invalid.');
  if (!isString(aquarium.type) || typeof aquarium.volumeGallons !== 'number' || !Number.isFinite(aquarium.volumeGallons) || aquarium.volumeGallons <= 0) {
    throw new Error('Backup aquarium configuration is invalid.');
  }
  if (!isString(aquarium.createdAt) || Number.isNaN(Date.parse(aquarium.createdAt))) throw new Error('Backup aquarium creation time is invalid.');

  if (!aquariumTypes.some((type) => type === aquarium.type)) throw new Error('Unknown aquarium type.');
  const ids = new Map<string, Set<string>>();
  for (const key of ['readings', 'tasks', 'husbandryEvents', 'livestock', 'equipment', 'inventoryEvents', 'targetOverrides', 'photos']) {
    const seen = new Set<string>();
    ids.set(key, seen);
    for (const row of requireArray(value.data[key], key)) {
      if (!isRecord(row) || row.aquariumId !== aquarium.id) throw new Error(`Invalid aquarium reference in ${key}.`);
      const id = key === 'targetOverrides' ? row.parameter : row.id;
      if (!isString(id) || !id.trim() || seen.has(id)) throw new Error(`Invalid or duplicate identifier in ${key}.`);
      seen.add(id);
      if (key === 'readings' || key === 'targetOverrides') {
        if (!isString(row.parameter) || !Object.prototype.hasOwnProperty.call(parameterCatalog, row.parameter)) {
          throw new Error('Unknown water parameter.');
        }
      }
      if (key === 'readings' && (!Number.isFinite(row.value) || !isString(row.recordedAt) || Number.isNaN(Date.parse(row.recordedAt)))) {
        throw new Error('Invalid water reading.');
      }
      if (key === 'targetOverrides' && (typeof row.min !== 'number' || typeof row.max !== 'number' ||
        !Number.isFinite(row.min) || !Number.isFinite(row.max) || row.min > row.max)) throw new Error('Invalid target range.');
      if (key === 'tasks') {
        if (value.schemaVersion === 1 && row.recurrence === undefined) row.recurrence = 'none';
        if (row.sound !== undefined && typeof row.sound !== 'boolean') throw new Error('Invalid reminder sound.');
        if (!taskRecurrences.some((item) => item === row.recurrence) ||
          (row.dueAt === null ? row.recurrence !== 'none' : !isString(row.dueAt) || Number.isNaN(Date.parse(row.dueAt)))) {
          throw new Error('Invalid task schedule.');
        }
      }
      if (key === 'inventoryEvents') {
        const items = row.entityType === 'livestock' ? 'livestock' : row.entityType === 'equipment' ? 'equipment' : null;
        if (!items || !isString(row.entityId) || !ids.get(items)?.has(row.entityId)) throw new Error('Inventory history references an unknown item.');
      }
    }
  }

  if (value.schemaVersion === 1) value.media = [];

  if (value.schemaVersion >= 2) {
    const media = requireArray(value.media, 'media');
    const mediaPhotoIds = new Set<string>();
    let totalMediaBytes = 0;

    for (const entry of media) {
      if (!isRecord(entry)) throw new Error('Backup media entry is invalid.');
      if (!isString(entry.photoId) || !isString(entry.storageKey) || !isString(entry.mimeType) || !isString(entry.base64)) {
        throw new Error('Backup media metadata is invalid.');
      }
      if (typeof entry.byteLength !== 'number' || !Number.isFinite(entry.byteLength) || entry.byteLength < 0) {
        throw new Error('Backup media size is invalid.');
      }
      if (!/^[a-zA-Z0-9._-]{1,160}$/.test(entry.storageKey)) throw new Error('Invalid media storage key.');
      if (entry.byteLength > MAX_BACKUP_MEDIA_FILE_BYTES + 2) throw new Error('A backup photo exceeds the supported 20 MB limit.');
      const encoded = entry.base64.replace(/[\r\n]/g, '');
      if (!encoded || encoded.length % 4 || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) {
        throw new Error('Backup contains an invalid media payload.');
      }
      if (!ids.get('photos')?.has(entry.photoId)) throw new Error('Unknown backup photo.');
      if (mediaPhotoIds.has(entry.photoId)) throw new Error('Backup contains duplicate media for one photo.');
      mediaPhotoIds.add(entry.photoId);

      const legacySize = encoded.length * 3 / 4;
      const bytes = legacySize - (encoded.endsWith('==') ? 2 : encoded.endsWith('=') ? 1 : 0);
      // Beta 0.9.0 included padding in the recorded length.
      if (entry.byteLength !== legacySize && entry.byteLength !== bytes) throw new Error('Backup media size verification failed.');
      entry.byteLength = bytes;
      entry.base64 = encoded;
      if (bytes > MAX_BACKUP_MEDIA_FILE_BYTES) throw new Error('A backup photo exceeds the supported 20 MB limit.');
      totalMediaBytes += bytes;
      if (totalMediaBytes > MAX_BACKUP_MEDIA_TOTAL_BYTES) throw new Error('Backup media exceeds the supported 100 MB total limit.');
    }
  }

  return value as unknown as BattleReefBackup;
}

export function previewBackup(backup: BattleReefBackup): RestorePreview {
  const media = backup.media ?? [];
  const restorablePhotoIds = new Set(media.map((entry) => entry.photoId));
  const unavailablePhotos = backup.data.photos.filter((photo) => !restorablePhotoIds.has(photo.id)).length;

  const warnings: string[] = [];
  if (backup.schemaVersion < 2 && backup.data.photos.length > 0) {
    warnings.push('This legacy backup contains photo metadata only. Image files will be marked unavailable.');
  } else if (unavailablePhotos > 0) {
    warnings.push(`${unavailablePhotos} photo record${unavailablePhotos === 1 ? '' : 's'} do not include restorable image data and will be marked unavailable.`);
  }

  return {
    aquariumName: backup.data.aquarium.name,
    exportedAt: backup.exportedAt,
    schemaVersion: backup.schemaVersion,
    counts: {
      readings: backup.data.readings.length,
      tasks: backup.data.tasks.length,
      husbandryEvents: backup.data.husbandryEvents.length,
      livestock: backup.data.livestock.length,
      equipment: backup.data.equipment.length,
      inventoryEvents: backup.data.inventoryEvents.length,
      targetOverrides: backup.data.targetOverrides.length,
      photos: backup.data.photos.length,
    },
    mediaFiles: media.length,
    mediaBytes: media.reduce((total, entry) => total + entry.byteLength, 0),
    warnings,
  };
}

function restoredId(prefix: string, original: string) {
  const fragment = original.replace(/[^a-zA-Z0-9]/g, '').slice(-10) || 'record';
  return `${prefix}_restore_${Date.now()}_${Math.random().toString(36).slice(2,8)}_${fragment}`;
}

export function restoreNameError(input: string, existing: { name: string }[]) {
  const name = input.trim();
  if (name.length < 2 || name.length > 60) return 'Enter a name with 2 to 60 characters.';
  if (existing.some(a => a.name.trim().normalize().toLowerCase() === name.normalize().toLowerCase())) {
    return 'This name is already in use. Choose another name for the new aquarium.';
  }
  return '';
}

export async function restoreBackup(db: SQLiteDatabase, backup: BattleReefBackup,
  storage?: Pick<typeof import('./media-storage'), 'restoreManagedMediaBase64' | 'deleteManagedMedia'>, requestedName?: string) {
  const source = backup.data;
  const name = (requestedName ?? source.aquarium.name).trim();
  async function checkName() {
    const error = restoreNameError(name, await db.getAllAsync<{ name: string }>('SELECT name FROM aquariums'));
    if (error) throw new Error(error);
  }
  if (requestedName !== undefined) await checkName();
  const aquariumId = restoredId('aq', source.aquarium.id);
  const livestockIds = new Map(source.livestock.map((item) => [item.id, restoredId('livestock', item.id)]));
  const equipmentIds = new Map(source.equipment.map((item) => [item.id, restoredId('equipment', item.id)]));
  const taskIds = new Map(source.tasks.map((item) => [item.id, restoredId('task', item.id)]));
  const restoredMedia = new Map<string, ManagedMedia>();
  const createdMediaUris: string[] = [];

  try {
    const photoIds = new Set(source.photos.map(photo => photo.id));
    for (const entry of (backup.media ?? []) as BackupMediaEntry[]) {
      const photoExists = photoIds.has(entry.photoId);
      if (!photoExists) throw new Error('Backup media references an unknown photo record.');

      storage ??= await import('./media-storage');
      const managed = await storage.restoreManagedMediaBase64(entry.storageKey, entry.base64);
      restoredMedia.set(entry.photoId, managed);
      createdMediaUris.push(managed.uri);
    }

    await db.withTransactionAsync(async () => {
    if (requestedName !== undefined) await checkName();

    await db.runAsync(
      'INSERT INTO aquariums (id, name, type, volume_gallons, created_at) VALUES (?, ?, ?, ?, ?)',
      aquariumId, name, source.aquarium.type, source.aquarium.volumeGallons, source.aquarium.createdAt,
    );

    // Stay under SQLite's older 999-variable limit and bound bridge allocations.
    const batchSize = 90;
    for (let start = 0; start < source.readings.length; start += batchSize) {
      const rows = source.readings.slice(start, start + batchSize);
      const placeholders = rows.map(() => '(?,?,?,?,?,?,?,?,?,?)').join(',');
      await db.runAsync(
        `INSERT INTO parameter_readings
          (id, aquarium_id, parameter, value, unit, recorded_at, note, source, confidence, confirmed_at)
          VALUES ${placeholders}`,
        ...rows.flatMap(r => [restoredId('reading', r.id), aquariumId, r.parameter, r.value, r.unit,
          r.recordedAt, r.note, r.source, r.confidence, r.confirmedAt]),
      );
    }

    for (const task of source.tasks) {
      await db.runAsync(
        `INSERT INTO maintenance_tasks
          (id, aquarium_id, title, due_at, completed_at, created_at, recurrence, notification_id, parent_task_id, sound)
          VALUES (?, ?, ?, ?, ?, ?, ?, NULL, ?, ?)`,
        taskIds.get(task.id)!, aquariumId, task.title, task.dueAt, task.completedAt, task.createdAt, task.recurrence,
        task.parentTaskId ? taskIds.get(task.parentTaskId) ?? null : null, task.sound ? 1 : 0,
      );
    }

    for (const event of source.husbandryEvents) {
      await db.runAsync(
        `INSERT INTO husbandry_events
          (id, aquarium_id, kind, occurred_at, amount, unit, subject, note, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        restoredId('event', event.id), aquariumId, event.kind, event.occurredAt, event.amount, event.unit, event.subject, event.note, event.createdAt,
      );
    }

    for (const item of source.livestock) {
      await db.runAsync(
        `INSERT INTO livestock
          (id, aquarium_id, name, species, kind, quantity, status, acquired_at, note, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        livestockIds.get(item.id)!, aquariumId, item.name, item.species, item.kind, item.quantity, item.status, item.acquiredAt, item.note, item.createdAt,
      );
    }

    for (const item of source.equipment) {
      await db.runAsync(
        `INSERT INTO equipment
          (id, aquarium_id, name, manufacturer, model, kind, status, installed_at, warranty_ends_at, note, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        equipmentIds.get(item.id)!, aquariumId, item.name, item.manufacturer, item.model, item.kind, item.status,
        item.installedAt, item.warrantyEndsAt, item.note, item.createdAt,
      );
    }

    for (const event of source.inventoryEvents) {
      const entityId = event.entityType === 'livestock'
        ? livestockIds.get(event.entityId)
        : equipmentIds.get(event.entityId);
      if (!entityId) throw new Error('Inventory history references an unknown item.');
      await db.runAsync(
        `INSERT INTO inventory_events
          (id, aquarium_id, entity_type, entity_id, kind, from_status, to_status, note, occurred_at, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        restoredId('inventory_event', event.id), aquariumId, event.entityType, entityId, event.kind,
        event.fromStatus, event.toStatus, event.note, event.occurredAt, event.createdAt,
      );
    }

    for (const target of source.targetOverrides) {
      await db.runAsync(
        `INSERT INTO target_overrides (aquarium_id, parameter, min_value, max_value, updated_at)
          VALUES (?, ?, ?, ?, ?)`,
        aquariumId, target.parameter, target.min, target.max, target.updatedAt,
      );
    }

    for (const photo of source.photos) {
      const managed = restoredMedia.get(photo.id);
      await db.runAsync(
        `INSERT INTO photo_records
          (id, aquarium_id, uri, caption, linked_livestock_id, captured_at, created_at, storage_key, media_state, viewpoint, lighting_profile, guided_capture)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        restoredId('photo', photo.id), aquariumId, managed?.uri ?? '', photo.caption,
        photo.linkedLivestockId ? livestockIds.get(photo.linkedLivestockId) ?? null : null,
        photo.capturedAt, photo.createdAt, managed?.storageKey ?? null, managed ? 'managed' : 'missing',
        photo.viewpoint, photo.lightingProfile, photo.guidedCapture ? 1 : 0,
      );
    }
    });

    return aquariumId;
  } catch (error) {
    for (const uri of createdMediaUris) {
      await storage?.deleteManagedMedia(uri);
    }
    throw error;
  }
}
