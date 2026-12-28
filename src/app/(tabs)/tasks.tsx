import { canUndo } from '@/data/corrections';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, Text, View } from 'react-native';

import { Screen } from '@/components/app/screen';
import { EmptyState, IconButton, LoadingState, PrimaryButton } from '@/components/app/ui';
import { Brand } from '@/constants/theme';
import { useAppData } from '@/providers/app-data-provider';
import { formatDueDate } from '@/utils/format';
import { getTaskDueState } from '@/services/task-reminders';

export default function TasksScreen() {
  const { fontScale, width } = useWindowDimensions();
  const stack = fontScale > 1.3 || width / fontScale < 330;
  const router = useRouter();
  const { loading, selectedAquarium, tasks, toggleTask } = useAppData();

  const [clock, setClock] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setClock(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function toggle(task: (typeof tasks)[number]) {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      await toggleTask(task);
    } catch {
      setError('Could not refresh this task. Check its status before trying again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen
      action={selectedAquarium ? <IconButton icon="add" label="Add task" onPress={() => router.push('/task/new')} /> : undefined}
      subtitle={selectedAquarium ? `Maintenance for ${selectedAquarium.name}` : 'Plan consistent aquarium care'}
      title="Tasks">
      {error ? <Text accessibilityRole="alert" style={{ color: Brand.red }}>{error}</Text> : null}
      {loading ? <LoadingState /> : null}
      {!loading && !selectedAquarium ? (
        <EmptyState
          action={<PrimaryButton label="Create aquarium" onPress={() => router.push('/aquarium/new')} />}
          body="Create an aquarium before scheduling maintenance."
          icon="fish-outline"
          title="No aquarium selected"
        />
      ) : null}
      {selectedAquarium && tasks.length === 0 ? (
        <EmptyState
          action={<PrimaryButton icon="add" label="Add first task" onPress={() => router.push('/task/new')} />}
          body="Add water changes, filter service, dosing checks, and other recurring care items."
          icon="calendar-outline"
          title="Your maintenance list is clear"
        />
      ) : null}
      {tasks.map((task) => {
        const completed = Boolean(task.completedAt);
        const locked = completed && !canUndo(task,tasks);
        const dueState = getTaskDueState(task);
        const dueColor = dueState === 'overdue' ? Brand.red : dueState === 'due_today' ? Brand.amber : Brand.textMuted;
        return (
          <Pressable
            disabled={busy || locked}
            accessibilityHint={locked ? 'Undo the latest completion first.' : completed ? 'Reopens this maintenance task when supported.' : 'Marks this maintenance task complete.'}
            accessibilityLabel={`${task.title}. ${task.notificationId && task.dueAt ? new Date(task.dueAt).toLocaleString() : ''} . ${completed ? (locked ? 'Completed · History' : 'Completed · Undo') : dueState === 'overdue' ? 'Overdue' : dueState === 'due_today' ? 'Due today' : formatDueDate(task.dueAt)}`}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: completed, disabled: busy || locked }}
            key={task.id}
            onPress={() => void toggle(task)}
            style={[styles.row, stack && { flexDirection: 'column', alignItems: 'stretch' }, completed && styles.completedRow, dueState === 'overdue' && styles.overdueRow]}>
            <View style={[styles.check, completed && styles.checked, dueState === 'overdue' && styles.overdueCheck]}>
              {completed ? <Ionicons color={Brand.navy} name="checkmark" size={18} /> : null}
            </View>
            <View style={[styles.details, stack && { flex: 0 }]}>
              <View style={[styles.titleRow, stack && { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}>
                <Text style={[styles.title, stack && { fontSize: 13 }, completed && styles.completedText]}>{task.title}</Text>
                {task.recurrence !== 'none' ? (
                  <View style={styles.repeatBadge}><Ionicons color={Brand.cyan} name="repeat" size={12} /><Text style={styles.repeatText}>{task.recurrence}</Text></View>
                ) : null}
              </View>
              <Text style={[styles.due, { color: dueColor }]}>
                {completed ? (locked ? 'Completed · History' : 'Completed · Undo') : dueState === 'overdue' ? `Overdue · ${formatDueDate(task.dueAt)}` : dueState === 'due_today' ? 'Due today' : formatDueDate(task.dueAt)}
              </Text>
              {completed && task.dueAt && <Text style={{color:Brand.textMuted}}>Due {formatDueDate(task.dueAt)}</Text>}
              {completed && !locked && task.recurrence!=='none' && <Text style={{color:Brand.cyan}}>Undo will replace the next occurrence.</Text>}
              {!completed && task.notificationId ? <Text style={styles.reminder}>{task.dueAt && new Date(task.dueAt).getTime() <= clock ? 'Reminder time passed' : 'Local reminder scheduled'}{task.dueAt ? ' · ' + new Date(task.dueAt).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) : ''} · {task.sound ? 'Sound on' : 'Silent'}</Text> : null}
            </View>
          </Pressable>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 13, backgroundColor: Brand.surface, borderColor: Brand.border, borderWidth: 1, borderRadius: 17, padding: 15 },
  completedRow: { opacity: 0.94 },
  overdueRow: { borderColor: '#713338' },
  check: { width: 28, height: 28, borderRadius: 9, borderWidth: 2, borderColor: Brand.cyan, alignItems: 'center', justifyContent: 'center' },
  checked: { backgroundColor: Brand.green, borderColor: Brand.green },
  overdueCheck: { borderColor: Brand.red },
  details: { flex: 1 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  title: { color: Brand.text, fontSize: 15, fontWeight: '800' },
  repeatBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: Brand.cyanSoft, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8 },
  repeatText: { color: Brand.cyan, fontSize: 9, fontWeight: '900', textTransform: 'uppercase' },
  completedText: { textDecorationLine: 'line-through' },
  due: { color: Brand.textMuted, fontSize: 12, marginTop: 4 },
  reminder: { color: Brand.green, fontSize: 10, fontWeight: '800', marginTop: 3 },
});
