import type { SQLiteDatabase } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';

import { Brand } from '@/constants/theme';
import { validateReading } from '@/domain/validation';
import { createAquarium, createReading, listAquariums, listReadings } from '@/data/repository';
import { parameterCatalog, type ParameterKey, type ParameterReading } from '@/domain/models';

export default function Dashboard({ db }: { db?: SQLiteDatabase }) {
  const { width } = useWindowDimensions();
  const scale = Math.max(0.65, Math.min(1.4, width / 1600));
  const [id, setId] = useState('');
  const [readings, setReadings] = useState<ParameterReading[]>([]);
  const [selected, select] = useState<ParameterKey>('temperature');
  const [focus, setFocus] = useState('');
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    async function load() {
      if (!db) {
        setId('session');
        return;
      }
      const tank =
        (await listAquariums(db))[0] ??
        (await createAquarium(db, { name: 'TV test reef', volumeGallons: 75, type: 'reef' }));
      setReadings(await listReadings(db, tank.id));
      setId(tank.id);
    }
    load().catch(() => setError('Cannot open TV storage. Restart the app to retry.'));
  }, [db]);

  async function save() {
    if (!id || busy) return;
    setBusy(true);
    try {
      if (!/^\d+(\.\d+)?$/.test(value.trim())) throw Error('Enter a numeric reading.');
      const input = { parameter: selected, value: Number(value), note: null };
      const check = validateReading(input);
      if (!check.valid) throw Error(check.message);
      const now = new Date().toISOString();
      const reading: ParameterReading = db ? await createReading(db, id, input) : {
        ...input, id: now, aquariumId: id, unit: parameterCatalog[selected].unit,
        recordedAt: now, source: 'manual_user', confidence: null, confirmedAt: now,
      };
      setReadings((rows) => [reading, ...rows].slice(0, 250));
      setValue('');
      setError('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save this test.');
    } finally {
      setBusy(false);
    }
  }
  const field = parameterCatalog[selected];
  const label = { fontSize: 24 * scale, color: Brand.textMuted };
  const focusProps = (key: string) => ({ onFocus: () => setFocus(key), onBlur: () => setFocus('') });
  return (
    <ScrollView
      style={{ backgroundColor: Brand.background }}
      contentContainerStyle={{ paddingHorizontal: '6%', paddingVertical: 48 * scale, gap: 22 * scale }}
    >
      <View style={styles.row}>
        <Image
          style={{ width: 80 * scale, height: 80 * scale }}
          source={require('../assets/brand/battlereef-mark.webp')}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 44 * scale, color: Brand.text, fontWeight: '800' }}>TV test reef</Text>
          <Text style={label}>75 gal · {db ? 'Temporary test data on this TV only.' : 'Session only. Tests clear on exit.'} No phone sync.</Text>
        </View>
        <Text style={[label, { color: Brand.cyan }]}>BATTLEREEF / 0.9.1</Text>
      </View>
      <View style={[styles.row, { flexWrap: 'wrap', gap: 16 * scale }]}>
        {(Object.keys(parameterCatalog) as ParameterKey[]).map((key) => {
          const item = parameterCatalog[key];
          const latest = readings.find((r) => r.parameter === key);
          return (
            <Pressable
              key={key}
              focusable
              accessibilityRole="button"
              accessibilityState={{ selected: selected === key }}
              {...focusProps(key)}
              onPress={() => {
                select(key);
                setValue('');
                setError('');
              }}
              style={[
                styles.box,
                { width: '32%', flexGrow: 1, padding: 20 * scale },
                selected === key && styles.active,
                focus === key && styles.focus,
              ]}
            >
              <Text style={label}>{item.label}</Text>
              <Text style={{ fontSize: 42 * scale, color: Brand.text, fontWeight: '700' }}>
                {latest ? latest.value.toFixed(item.decimals) : '···'} <Text style={label}>{item.unit}</Text>
              </Text>
              <Text style={[label, { fontSize: 20 * scale }]}>
                {latest ? new Date(latest.recordedAt).toLocaleString() : 'No test yet'}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.row}>
        <Text style={[label, { flex: 1 }]}>
          {field.label} ({field.unit})
        </Text>
        <TextInput
          {...focusProps('input')}
          style={[styles.box, label, { flex: 1, color: Brand.text }, focus === 'input' && styles.focus]}
          value={value}
          keyboardType="decimal-pad"
          accessibilityLabel="Test value"
          placeholder="Enter value"
          placeholderTextColor={Brand.textMuted}
          onChangeText={setValue}
        />
        <Pressable
          focusable
          {...focusProps('save')}
          disabled={!id || busy}
          accessibilityRole="button"
          onPress={save}
          style={[styles.box, styles.active, focus === 'save' && styles.focus]}
        >
          <Text style={[label, { color: Brand.text }]}>Save test</Text>
        </Pressable>
      </View>
      {error ? (
        <Text accessibilityRole="alert" style={[label, { color: Brand.red }]}>
          {error}
        </Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 20 },
  box: {
    backgroundColor: Brand.surface,
    borderWidth: 4,
    borderColor: Brand.border,
    padding: 14,
    borderRadius: 16,
  },
  active: { backgroundColor: Brand.cyanSoft, borderColor: Brand.cyan },
  focus: { borderColor: Brand.text, backgroundColor: Brand.surfaceRaised },
});
