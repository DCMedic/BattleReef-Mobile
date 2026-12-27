import type {
  Aquarium, Equipment, HusbandryEvent, InventoryEvent, Livestock,
  MaintenanceTask, ParameterReading, PhotoRecord, TargetOverride,
} from '@/domain/models';

export const BACKUP_SCHEMA_VERSION = 2;
export const MAX_BACKUP_MEDIA_FILE_BYTES = 20 * 1024 * 1024;
export const MAX_BACKUP_MEDIA_TOTAL_BYTES = 100 * 1024 * 1024;

export type AquariumExportData = {
  aquarium: Aquarium;
  readings: ParameterReading[];
  tasks: MaintenanceTask[];
  husbandryEvents: HusbandryEvent[];
  livestock: Livestock[];
  equipment: Equipment[];
  inventoryEvents: InventoryEvent[];
  targetOverrides: TargetOverride[];
  photos: PhotoRecord[];
};

export type BackupMediaEntry = {
  photoId: string;
  storageKey: string;
  mimeType: string;
  byteLength: number;
  base64: string;
};

export type BattleReefBackup = {
  format: 'battlereef-backup';
  schemaVersion: number;
  exportedAt: string;
  app: 'BattleReef Mobile';
  scope: 'aquarium';
  data: AquariumExportData;
  media?: BackupMediaEntry[];
};

export function createBackup(data: AquariumExportData, media: BackupMediaEntry[] = []): BattleReefBackup {
  return {
    format: 'battlereef-backup',
    schemaVersion: BACKUP_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    app: 'BattleReef Mobile',
    scope: 'aquarium',
    data,
    media,
  };
}
