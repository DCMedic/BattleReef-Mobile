import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { FormScreen } from '@/components/app/form-screen';
import { Field, PrimaryButton } from '@/components/app/ui';
import { Brand } from '@/constants/theme';
import { taskRecurrences, type TaskRecurrence } from '@/domain/models';
import { useAppData } from '@/providers/app-data-provider';

export default function NewTaskScreen() {
  return <TankContent key={useAppData().selectedAquarium?.id}/>;
}
function TankContent() {
  const router = useRouter();
  const { addTask, selectedAquarium } = useAppData();
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [saving, setSaving] = useState(false);
  const [recurrence, setRecurrence] = useState<TaskRecurrence>('none');
  const [error, setError] = useState('');

  const [clock, setClock] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setClock(Date.now()), 15000);
    return () => clearInterval(timer);
  }, []);
  const [time, setTime] = useState('12:00');
  const [sound, setSound] = useState(false);
  const timeValid = /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
  const parsedDue = dueDate.trim() ? new Date(`${dueDate.trim()}T${timeValid ? time : '12:00'}:00`) : null;
  const dueValid = !parsedDue || (
    /^\d{4}-\d{2}-\d{2}$/.test(dueDate.trim()) &&
    parsedDue.getMonth() + 1 === Number(dueDate.trim().slice(5, 7)) &&
    parsedDue.getDate() === Number(dueDate.trim().slice(-2))
  );
  const localTimeExists = !parsedDue || !dueValid || (parsedDue.getHours() === Number(time.slice(0,2)) && parsedDue.getMinutes() === Number(time.slice(-2)));
  const valid = localTimeExists && Boolean(selectedAquarium) && title.trim().length >= 2 && dueValid && (!parsedDue || timeValid) && (recurrence === 'none' || Boolean(parsedDue));

  async function save() {
    if (!valid || saving) return;
    setSaving(true);
    setError('');
    try {
      await addTask({ title, dueAt: parsedDue?.toISOString() ?? null, recurrence, sound: Boolean(parsedDue) && sound });
      router.back();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not save the task.');
      setSaving(false);
    }
  }

  return (
    <FormScreen intro={`Add a maintenance item for ${selectedAquarium?.name ?? 'your aquarium'}. Set a due date to track it on your task list.`}>
      <Field
        autoCapitalize="sentences"
        autoFocus
        label="Task"
        maxLength={100}
        onChangeText={setTitle}
        placeholder="20% water change"
        value={title}
      />
      <Field
        hint="Optional. Use YYYY-MM-DD, for example 2026-09-06."
        keyboardType="numbers-and-punctuation"
        label="Due date"
        maxLength={10}
        onChangeText={setDueDate}
        placeholder="YYYY-MM-DD"
        value={dueDate}
      />
      {!dueValid ? <Text accessibilityRole="alert" style={styles.error}>Enter a valid date in YYYY-MM-DD format.</Text> : null}

      {parsedDue && dueValid ? (
        <>
          <Field label="Reminder time" hint="Local time, 24-hour format (HH:MM)" value={time}
            maxLength={5} onChangeText={setTime} keyboardType="numbers-and-punctuation" />
          {!timeValid ? <Text accessibilityRole="alert" style={styles.error}>Enter a time from 00:00 to 23:59.</Text> :
            !localTimeExists ? <Text accessibilityRole="alert" style={styles.error}>This time does not exist on that date. Choose another time.</Text> :
            parsedDue.getTime() <= clock ? <Text style={styles.hint}>This time has passed. No reminder will fire.</Text> : null}
          <Pressable accessibilityRole="switch" accessibilityState={{ checked: sound }}
            style={[styles.chip, { minHeight: 48, justifyContent: 'center' }, sound && styles.active]}
            onPress={() => setSound(!sound)}>
            <Text style={styles.label}>Reminder sound · {sound ? 'Default' : 'Silent'}</Text>
          </Pressable>
        </>
      ) : null}
      <Text style={styles.label}>Repeat</Text>
      <View style={styles.chips}>
        {taskRecurrences.map((item) => (
          <Pressable accessibilityRole="button" accessibilityState={{ selected: recurrence === item }} key={item} onPress={() => setRecurrence(item)} style={[styles.chip, recurrence === item && styles.active]}>
            <Text style={[styles.chipText, recurrence === item && styles.activeText]}>{item}</Text>
          </Pressable>
        ))}
      </View>
      {recurrence !== 'none' && !parsedDue ? <Text style={styles.hint}>Recurring tasks require a due date.</Text> : null}
      <Text style={styles.hint}>{Platform.OS === 'web' ? 'Local reminders are available on iOS and Android.' : 'BattleReef will request notification permission when the first future reminder is scheduled.'}</Text>
      {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
      <PrimaryButton disabled={!valid || saving} label={saving ? 'Saving…' : 'Add task'} onPress={() => void save()} />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  error: { color: Brand.red, fontSize: 13, lineHeight: 18 },
  label: { color: Brand.text, fontSize: 13, fontWeight: '800' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 12, paddingVertical: 9, borderRadius: 11, borderWidth: 1, borderColor: Brand.border, backgroundColor: Brand.surface },
  active: { backgroundColor: Brand.cyanSoft, borderColor: Brand.cyan },
  chipText: { color: Brand.textMuted, fontSize: 12, fontWeight: '800', textTransform: 'capitalize' },
  activeText: { color: Brand.cyan },
  hint: { color: Brand.textFaint, fontSize: 11, lineHeight: 16 },
});
