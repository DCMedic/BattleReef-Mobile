import { undoCompletion, deleteItem } from '@/data/corrections';
import { useSQLiteContext } from 'expo-sqlite';
import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  createAquarium as insertAquarium,
  createHusbandryEvent as insertHusbandryEvent,
  createPhotoRecord as insertPhotoRecord,
  createLivestock as insertLivestock,
  createEquipment as insertEquipment,
  createReading as insertReading,
  createTask as insertTask,
  deleteTargetOverride as removeTargetOverride,
  getSelectedAquariumId,
  listAquariums,
  listHusbandryEvents,
  listAllHusbandryEvents,
  listPhotos,
  listAllPhotos,
  listLivestock,
  listEquipment,
  listInventoryEvents,
  listAllInventoryEvents,
  listReadings,
  listStabilityReadings,
  listAllReadings,
  listTargetOverrides,
  listTasks,
  saveSelectedAquariumId,
  saveTargetOverride as upsertTargetOverride,
  completeTask as persistTaskCompletion,
  setTaskNotificationId,
  updateLivestockStatus as persistLivestockStatus,
  updateEquipmentStatus as persistEquipmentStatus,
  updatePhotoMediaState as persistPhotoMediaState,
  recordEquipmentService as persistEquipmentService,
} from '@/data/repository';
import { cancelTaskReminder, nextRecurringDue, scheduleTaskReminder } from '@/services/task-reminders';
import { deleteAquariumRecords } from '@/data/delete-aquarium';
import { restoreBackup } from '@/services/data-restore';
import type { AquariumExportData, BattleReefBackup } from '@/services/data-export';
import type {
  Aquarium,
  HusbandryEvent,
  Livestock,
  Equipment,
  InventoryEvent,
  LivestockStatus,
  EquipmentStatus,
  MaintenanceTask,
  NewAquarium,
  NewHusbandryEvent,
  NewLivestock,
  NewEquipment,
  NewReading,
  NewTask,
  ParameterKey,
  ParameterReading,
  PhotoRecord,
  NewPhotoRecord,
  TargetOverride,
} from '@/domain/models';

type AppDataValue = {
  loading: boolean;
  dataError: string | null;
  aquariums: Aquarium[];
  selectedAquarium: Aquarium | null;
  readings: ParameterReading[];
  stabilityReadings: ParameterReading[];
  tasks: MaintenanceTask[];
  husbandryEvents: HusbandryEvent[];
  livestock: Livestock[];
  equipment: Equipment[];
  inventoryEvents: InventoryEvent[];
  targetOverrides: TargetOverride[];
  photos: PhotoRecord[];
  deleteAquarium: (id: string) => Promise<void>;
  selectAquarium: (aquariumId: string) => Promise<void>;
  addAquarium: (input: NewAquarium) => Promise<void>;
  addReading: (input: NewReading) => Promise<void>;
  addTask: (input: NewTask) => Promise<void>;
  addHusbandryEvent: (input: NewHusbandryEvent) => Promise<void>;
  addLivestock: (input: NewLivestock) => Promise<void>;
  addEquipment: (input: NewEquipment) => Promise<void>;
  setLivestockStatus: (
    item: Livestock,
    status: LivestockStatus,
    note?: string,
    quantity?: number,
  ) => Promise<void>;
  setEquipmentStatus: (item: Equipment, status: EquipmentStatus, note?: string) => Promise<void>;
  addEquipmentService: (item: Equipment, note: string) => Promise<void>;
  addPhoto: (input: NewPhotoRecord) => Promise<void>;
  markPhotoMissing: (photoId: string) => Promise<void>;
  repairMedia: (backup: BattleReefBackup) => Promise<number>;
  removeRecord: (kind: 'equipment' | 'livestock', id: string) => Promise<void>;
  toggleTask: (task: MaintenanceTask) => Promise<void>;
  saveTargetOverride: (parameter: ParameterKey, min: number, max: number) => Promise<void>;
  resetTargetOverride: (parameter: ParameterKey) => Promise<void>;
  restoreBackupArchive: (backup: BattleReefBackup, name: string) => Promise<void>;
  getSelectedAquariumExportData: () => Promise<AquariumExportData>;
};

export const AppDataContext = createContext<AppDataValue | null>(null);

export function AppDataProvider({ children }: PropsWithChildren) {
  const db = useSQLiteContext();
  const [loading, setLoading] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);
  const [aquariums, setAquariums] = useState<Aquarium[]>([]);
  const [selectedAquariumId, setSelectedAquariumId] = useState<string | null>(null);
  const activeId = useRef<string | null>(null);
  const [stabilityReadings, setStabilityReadings] = useState<ParameterReading[]>([]);
  const [readings, setReadings] = useState<ParameterReading[]>([]);
  const [tasks, setTasks] = useState<MaintenanceTask[]>([]);
  const [husbandryEvents, setHusbandryEvents] = useState<HusbandryEvent[]>([]);
  const [livestock, setLivestock] = useState<Livestock[]>([]);
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [inventoryEvents, setInventoryEvents] = useState<InventoryEvent[]>([]);
  const [targetOverrides, setTargetOverrides] = useState<TargetOverride[]>([]);
  const [photos, setPhotos] = useState<PhotoRecord[]>([]);

  const loadDetails = useCallback(
    async (aquariumId: string | null, persist = false) => {
      if (!aquariumId) {
        activeId.current = null;
        setStabilityReadings([]);
        setReadings([]);
        setTasks([]);
        setHusbandryEvents([]);
        setLivestock([]);
        setEquipment([]);
        setInventoryEvents([]);
        setTargetOverrides([]);
        setPhotos([]);
        return;
      }
      // Rebase sandbox paths after reinstalling an update. Do not block other data on I/O failure.
      try {
        const { reconnectPhotos } = await import('@/services/media-storage');
        await reconnectPhotos(db, aquariumId);
      } catch {
        /* Recovery remains available in Restore backup. */
      }
      const [
        nextReadings,
        nextDaily,
        nextTasks,
        nextEvents,
        nextOverrides,
        nextLivestock,
        nextEquipment,
        nextInventoryEvents,
        nextPhotos,
      ] = await Promise.all([
        listReadings(db, aquariumId),
        listStabilityReadings(db, aquariumId),
        listTasks(db, aquariumId),
        listHusbandryEvents(db, aquariumId),
        listTargetOverrides(db, aquariumId),
        listLivestock(db, aquariumId),
        listEquipment(db, aquariumId),
        listInventoryEvents(db, aquariumId),
        listPhotos(db, aquariumId),
      ]);
      if (persist) await saveSelectedAquariumId(db, aquariumId);
      activeId.current = aquariumId;
      setStabilityReadings(nextDaily);
      setSelectedAquariumId(aquariumId);
      setReadings(nextReadings);
      setTasks(nextTasks);
      setHusbandryEvents(nextEvents);
      setTargetOverrides(nextOverrides);
      setLivestock(nextLivestock);
      setEquipment(nextEquipment);
      setInventoryEvents(nextInventoryEvents);
      setPhotos(nextPhotos);
    },
    [db],
  );

  const bootstrap = useCallback(async () => {
    setDataError(null);
    try {
      const nextAquariums = await listAquariums(db);
      const savedId = await getSelectedAquariumId(db);
      const nextId = nextAquariums.some((item) => item.id === savedId) ? savedId : (nextAquariums[0]?.id ?? null);
      setAquariums(nextAquariums);
      await loadDetails(nextId);
    } catch (caught) {
      setDataError(caught instanceof Error ? caught.message : 'BattleReef could not load local aquarium data.');
    } finally {
      setLoading(false);
    }
  }, [db, loadDetails]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void bootstrap();
  }, [bootstrap]);

  const selectAquarium = useCallback(
    async (aquariumId: string) => {
      const previousId = selectedAquariumId;
      if (aquariumId === previousId) return;
      if (!aquariums.some((item) => item.id === aquariumId)) throw new Error('Aquarium is no longer available.');

      await loadDetails(aquariumId, true);
    },
    [aquariums, loadDetails, selectedAquariumId],
  );

  const deleteAquarium = useCallback(
    async (id: string) => {
      if (loading || id !== selectedAquariumId) throw new Error('Selection changed.');
      setLoading(true);
      try {
        const { deleteAquariumImage } = await import('@/services/media-storage');
        const { reminders, images } = await deleteAquariumRecords(db, id);
        setSelectedAquariumId(null);
        setAquariums([]);
        await loadDetails(null);
        await Promise.allSettled([
          ...reminders.map((row) => cancelTaskReminder(row.notification_id)),
          ...images.map((row) => deleteAquariumImage(row.uri, row.storage_key)),
        ]);
        await bootstrap();
      } finally {
        setLoading(false);
      }
    },
    [bootstrap, db, loadDetails, loading, selectedAquariumId],
  );

  const addAquarium = useCallback(
    async (input: NewAquarium) => {
      const aquarium = await insertAquarium(db, input);
      // A new aquarium has no history. Publish the new profile and empty details together.
      void loadDetails(null);
      setAquariums((previous) => [aquarium, ...previous]);
      activeId.current = aquarium.id;
      setSelectedAquariumId(aquarium.id);
      setDataError(null);
    },
    [db, loadDetails],
  );

  const addReading = useCallback(
    async (input: NewReading) => {
      if (!selectedAquariumId) throw new Error('Create an aquarium before logging a reading.');
      await insertReading(db, selectedAquariumId, input);
      {
        const rows = await listReadings(db, selectedAquariumId);
        if (activeId.current === selectedAquariumId) setReadings(rows);
      }
      {
        const rows = await listStabilityReadings(db, selectedAquariumId);
        if (activeId.current === selectedAquariumId) setStabilityReadings(rows);
      }
    },
    [db, selectedAquariumId],
  );

  const addTask = useCallback(
    async (input: NewTask) => {
      if (!selectedAquariumId) throw new Error('Create an aquarium before adding a task.');
      const task = await insertTask(db, selectedAquariumId, input);
      try {
        const notificationId = await scheduleTaskReminder(task);
        if (notificationId) await setTaskNotificationId(db, task.id, notificationId);
      } catch {
        // The task is durable even when the OS reminder service is unavailable.
      }
      {
        const rows = await listTasks(db, selectedAquariumId);
        if (activeId.current === selectedAquariumId) setTasks(rows);
      }
    },
    [db, selectedAquariumId],
  );

  const addHusbandryEvent = useCallback(
    async (input: NewHusbandryEvent) => {
      if (!selectedAquariumId) throw new Error('Create an aquarium before logging activity.');
      await insertHusbandryEvent(db, selectedAquariumId, input);
      {
        const rows = await listHusbandryEvents(db, selectedAquariumId);
        if (activeId.current === selectedAquariumId) setHusbandryEvents(rows);
      }
    },
    [db, selectedAquariumId],
  );

  const addLivestock = useCallback(
    async (input: NewLivestock) => {
      if (!selectedAquariumId) throw new Error('Create an aquarium before adding livestock.');
      await insertLivestock(db, selectedAquariumId, input);
      {
        const rows = await listLivestock(db, selectedAquariumId);
        if (activeId.current === selectedAquariumId) setLivestock(rows);
      }
    },
    [db, selectedAquariumId],
  );

  const addEquipment = useCallback(
    async (input: NewEquipment) => {
      if (!selectedAquariumId) throw new Error('Create an aquarium before adding equipment.');
      await insertEquipment(db, selectedAquariumId, input);
      {
        const rows = await listEquipment(db, selectedAquariumId);
        if (activeId.current === selectedAquariumId) setEquipment(rows);
      }
    },
    [db, selectedAquariumId],
  );

  const setLivestockStatus = useCallback(
    async (item: Livestock, status: LivestockStatus, note?: string, quantity?: number) => {
      await persistLivestockStatus(db, item, status, note, quantity);
      if (selectedAquariumId) {
        {
          const rows = await listLivestock(db, selectedAquariumId);
          if (activeId.current === selectedAquariumId) setLivestock(rows);
        }
        {
          const rows = await listInventoryEvents(db, selectedAquariumId);
          if (activeId.current === selectedAquariumId) setInventoryEvents(rows);
        }
      }
    },
    [db, selectedAquariumId],
  );

  const setEquipmentStatus = useCallback(
    async (item: Equipment, status: EquipmentStatus, note?: string) => {
      await persistEquipmentStatus(db, item, status, note);
      if (selectedAquariumId) {
        {
          const rows = await listEquipment(db, selectedAquariumId);
          if (activeId.current === selectedAquariumId) setEquipment(rows);
        }
        {
          const rows = await listInventoryEvents(db, selectedAquariumId);
          if (activeId.current === selectedAquariumId) setInventoryEvents(rows);
        }
      }
    },
    [db, selectedAquariumId],
  );

  const addEquipmentService = useCallback(
    async (item: Equipment, note: string) => {
      await persistEquipmentService(db, item, note);
      if (selectedAquariumId) {
        const rows = await listInventoryEvents(db, selectedAquariumId);
        if (activeId.current === selectedAquariumId) setInventoryEvents(rows);
      }
    },
    [db, selectedAquariumId],
  );

  const addPhoto = useCallback(
    async (input: NewPhotoRecord) => {
      if (!selectedAquariumId) throw new Error('Create an aquarium before adding photos.');
      await insertPhotoRecord(db, selectedAquariumId, input);
      {
        const rows = await listPhotos(db, selectedAquariumId);
        if (activeId.current === selectedAquariumId) setPhotos(rows);
      }
    },
    [db, selectedAquariumId],
  );

  const markPhotoMissing = useCallback(
    async (photoId: string) => {
      await persistPhotoMediaState(db, photoId, 'missing');
      if (selectedAquariumId) {
        const rows = await listPhotos(db, selectedAquariumId);
        if (activeId.current === selectedAquariumId) setPhotos(rows);
      }
    },
    [db, selectedAquariumId],
  );

  const repairMedia = useCallback(
    async (backup: BattleReefBackup) => {
      if (!selectedAquariumId) throw Error('Select an aquarium first.');
      const { reconnectPhotos } = await import('@/services/media-storage');
      const count = await reconnectPhotos(db, selectedAquariumId, backup);
      {
        const rows = await listPhotos(db, selectedAquariumId);
        if (activeId.current === selectedAquariumId) setPhotos(rows);
      }
      return count;
    },
    [db, selectedAquariumId],
  );

  const removeRecord = useCallback(
    async (kind: 'equipment' | 'livestock', id: string) => {
      if (!selectedAquariumId) throw Error('Select an aquarium first.');
      await deleteItem(db, selectedAquariumId, kind, id);
      const [fish, gear, events, images] = await Promise.all([
        listLivestock(db, selectedAquariumId),
        listEquipment(db, selectedAquariumId),
        listInventoryEvents(db, selectedAquariumId),
        listPhotos(db, selectedAquariumId),
      ]);
      if (activeId.current === selectedAquariumId) {
        setLivestock(fish);
        setEquipment(gear);
        setInventoryEvents(events);
        setPhotos(images);
      }
    },
    [db, selectedAquariumId],
  );

  const toggleTask = useCallback(
    async (task: MaintenanceTask) => {
      if (task.aquariumId !== selectedAquariumId) throw Error('Aquarium changed.');
      if (task.completedAt) {
        const obsolete = await undoCompletion(db, task);
        if (obsolete) await cancelTaskReminder(obsolete);
        try {
          const notificationId = await scheduleTaskReminder({ ...task, completedAt: null });
          if (notificationId) await setTaskNotificationId(db, task.id, notificationId);
        } catch {
          // Reopening the task must not fail because notification scheduling failed.
        }
      } else {
        const nextDueAt = nextRecurringDue(task.dueAt, task.recurrence);
        const nextTask = await persistTaskCompletion(db, task, nextDueAt);
        await cancelTaskReminder(task.notificationId);
        if (nextTask) {
          try {
            const notificationId = await scheduleTaskReminder(nextTask);
            if (notificationId) await setTaskNotificationId(db, nextTask.id, notificationId);
          } catch {
            // Task completion remains authoritative if the OS reminder service fails.
          }
        }
      }
      if (selectedAquariumId) {
        const rows = await listTasks(db, selectedAquariumId);
        if (activeId.current === selectedAquariumId) setTasks(rows);
      }
    },
    [db, selectedAquariumId],
  );

  const saveTargetOverride = useCallback(
    async (parameter: ParameterKey, min: number, max: number) => {
      if (!selectedAquariumId) throw new Error('Select an aquarium before changing targets.');
      await upsertTargetOverride(db, selectedAquariumId, parameter, min, max);
      {
        const rows = await listTargetOverrides(db, selectedAquariumId);
        if (activeId.current === selectedAquariumId) setTargetOverrides(rows);
      }
    },
    [db, selectedAquariumId],
  );

  const resetTargetOverride = useCallback(
    async (parameter: ParameterKey) => {
      if (!selectedAquariumId) return;
      await removeTargetOverride(db, selectedAquariumId, parameter);
      {
        const rows = await listTargetOverrides(db, selectedAquariumId);
        if (activeId.current === selectedAquariumId) setTargetOverrides(rows);
      }
    },
    [db, selectedAquariumId],
  );

  const getSelectedAquariumExportData = useCallback(async (): Promise<AquariumExportData> => {
    const aquarium = aquariums.find((item) => item.id === selectedAquariumId);
    if (!aquarium) throw new Error('Select an aquarium before exporting data.');

    const [
      allReadings,
      allHusbandryEvents,
      allInventoryEvents,
      allPhotos,
      allTasks,
      allLivestock,
      allEquipment,
      allTargets,
    ] = await Promise.all([
      listAllReadings(db, aquarium.id),
      listAllHusbandryEvents(db, aquarium.id),
      listAllInventoryEvents(db, aquarium.id),
      listAllPhotos(db, aquarium.id),
      listTasks(db, aquarium.id),
      listLivestock(db, aquarium.id),
      listEquipment(db, aquarium.id),
      listTargetOverrides(db, aquarium.id),
    ]);

    return {
      aquarium,
      readings: allReadings,
      tasks: allTasks,
      husbandryEvents: allHusbandryEvents,
      livestock: allLivestock,
      equipment: allEquipment,
      inventoryEvents: allInventoryEvents,
      targetOverrides: allTargets,
      photos: allPhotos,
    };
  }, [aquariums, db, selectedAquariumId]);

  const restoreBackupArchive = useCallback(
    async (backup: BattleReefBackup, name: string) => {
      const restoredAquariumId = await restoreBackup(db, backup, undefined, name);
      const restoredTasks = await listTasks(db, restoredAquariumId);

      for (const task of restoredTasks) {
        if (!task.completedAt && task.dueAt) {
          try {
            const notificationId = await scheduleTaskReminder(task);
            if (notificationId) await setTaskNotificationId(db, task.id, notificationId);
          } catch {
            // Restored task data remains valid even when reminder scheduling is unavailable.
          }
        }
      }

      setAquariums(await listAquariums(db));
      await saveSelectedAquariumId(db, restoredAquariumId);
      await loadDetails(restoredAquariumId);
    },
    [db, loadDetails],
  );

  const selectedAquarium = useMemo(
    () => aquariums.find((item) => item.id === selectedAquariumId) ?? null,
    [aquariums, selectedAquariumId],
  );

  const value = useMemo<AppDataValue>(
    () => ({
      loading,
      dataError,
      aquariums,
      selectedAquarium,
      readings,
      stabilityReadings,
      tasks,
      husbandryEvents,
      livestock,
      equipment,
      inventoryEvents,
      targetOverrides,
      photos,
      repairMedia,
      removeRecord,
      selectAquarium,
      deleteAquarium,
      addAquarium,
      addReading,
      addTask,
      addHusbandryEvent,
      addLivestock,
      addEquipment,
      setLivestockStatus,
      setEquipmentStatus,
      addEquipmentService,
      addPhoto,
      markPhotoMissing,
      toggleTask,
      saveTargetOverride,
      resetTargetOverride,
      restoreBackupArchive,
      getSelectedAquariumExportData,
    }),
    [
      loading,
      dataError,
      aquariums,
      selectedAquarium,
      readings,
      stabilityReadings,
      tasks,
      husbandryEvents,
      livestock,
      equipment,
      inventoryEvents,
      targetOverrides,
      photos,
      repairMedia,
      removeRecord,
      selectAquarium,
      deleteAquarium,
      addAquarium,
      addReading,
      addTask,
      addHusbandryEvent,
      addLivestock,
      addEquipment,
      setLivestockStatus,
      setEquipmentStatus,
      addEquipmentService,
      addPhoto,
      markPhotoMissing,
      toggleTask,
      saveTargetOverride,
      resetTargetOverride,
      restoreBackupArchive,
      getSelectedAquariumExportData,
    ],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const value = useContext(AppDataContext);
  if (!value) throw new Error('useAppData must be used within AppDataProvider');
  return value;
}
