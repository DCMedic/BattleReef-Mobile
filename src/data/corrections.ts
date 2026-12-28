import type { SQLiteDatabase } from 'expo-sqlite';
import type { MaintenanceTask } from '@/domain/models';

export function canUndo(task: MaintenanceTask, tasks: MaintenanceTask[]) {
  if (!task.completedAt) return false;
  if (task.recurrence === 'none') return true;
  const series = task.parentTaskId ?? task.id;
  const family = tasks.filter((t) => t.aquariumId === task.aquariumId && (t.parentTaskId ?? t.id) === series);
  const pending = family.filter((t) => !t.completedAt);
  return (
    pending.length === 1 &&
    pending[0].createdAt === task.completedAt &&
    !family.some(
      (t) => t.id !== task.id && t.completedAt && (t.completedAt > task.completedAt! || t.dueAt! > task.dueAt!),
    )
  );
}

export async function undoCompletion(db: SQLiteDatabase, task: MaintenanceTask) {
  let cancel: string | null = null;
  await db.withTransactionAsync(async () => {
    if (!task.completedAt) throw Error('This task is already open.');
    if (task.recurrence !== 'none') {
      const family = await db.getAllAsync<MaintenanceTask>(
        'SELECT id, aquarium_id AS aquariumId, parent_task_id AS parentTaskId, created_at AS createdAt, completed_at AS completedAt, due_at AS dueAt, recurrence, notification_id AS notificationId FROM maintenance_tasks WHERE aquarium_id=? AND COALESCE(parent_task_id,id)=?',
        task.aquariumId,
        task.parentTaskId ?? task.id,
      );
      const current = family.find((t) => t.id === task.id);
      if (!current || !canUndo(current, family)) throw Error('Undo the latest occurrence first.');
      const next = family.find((t) => !t.completedAt)!;
      const result = await db.runAsync(
        'DELETE FROM maintenance_tasks WHERE id=? AND aquarium_id=? AND completed_at IS NULL',
        next.id,
        task.aquariumId,
      );
      if (result.changes !== 1) throw Error('Schedule changed.');
      cancel = next.notificationId;
    }
    const result = await db.runAsync(
      'UPDATE maintenance_tasks SET completed_at=NULL, notification_id=NULL WHERE id=? AND aquarium_id=? AND completed_at=? AND recurrence=?',
      task.id,
      task.aquariumId,
      task.completedAt,
      task.recurrence,
    );
    if (result.changes !== 1) throw Error('Completion changed.');
  });
  return cancel;
}

export async function deleteItem(db: SQLiteDatabase, tank: string, kind: 'equipment' | 'livestock', id: string) {
  await db.withTransactionAsync(async () => {
    if (kind === 'livestock')
      await db.runAsync(
        'UPDATE photo_records SET linked_livestock_id=NULL WHERE aquarium_id=? AND linked_livestock_id=?',
        tank,
        id,
      );
    await db.runAsync(
      'DELETE FROM inventory_events WHERE aquarium_id=? AND entity_type=? AND entity_id=?',
      tank,
      kind,
      id,
    );
    const result = await db.runAsync(
      kind === 'livestock'
        ? 'DELETE FROM livestock WHERE aquarium_id=? AND id=?'
        : 'DELETE FROM equipment WHERE aquarium_id=? AND id=?',
      tank,
      id,
    );
    if (result.changes !== 1) throw Error('This record is no longer available.');
  });
}
