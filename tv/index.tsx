import type { SQLiteDatabase } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import {
  BackHandler,
  Platform,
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

  // tvOS forwards Menu to BackHandler only while explicitly intercepted.
  // Release it immediately when the system should handle navigation again.
  const interceptMenu = !busy && Boolean(value || error);
  useEffect(() => {
    if (Platform.OS !== 'ios' || !Platform.isTV || !interceptMenu) return;
    const { TVEventControl } = require('react-native');
    TVEventControl.enableTVMenuKey();
    return () => TVEventControl.disableTVMenuKey();
  }, [interceptMenu]);

  useEffect(() => {
    function clearDraft() {
      if (busy || (!value && !error)) return false;
      setValue('');
      setError('');
      return true;
    }
    if (Platform.OS !== 'web') {
      const subscription = BackHandler.addEventListener('hardwareBackPress', clearDraft);
      return () => subscription.remove();
    }
    // The browser preview lacks the native TV focus engine.
    function navigate(e: KeyboardEvent) {
      if (e.key === 'Escape' && clearDraft()) e.preventDefault();
      if (!e.key.startsWith('Arrow') || document.activeElement?.tagName === 'INPUT') return;
      const controls = Array.from(document.querySelectorAll<HTMLElement>('[role="button"], input'));
      const current = document.activeElement;
      if (!current || !controls.includes(current as HTMLElement)) return;
      const origin = current.getBoundingClientRect();
      const horizontal = e.key === 'ArrowRight' || e.key === 'ArrowLeft';
      const direction = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
      let best = Infinity;
      let next: HTMLElement | undefined;
      for (const control of controls) {
        const rect = control.getBoundingClientRect();
        const dx = rect.x + rect.width / 2 - origin.x - origin.width / 2;
        const dy = rect.y + rect.height / 2 - origin.y - origin.height / 2;
        const ahead = (horizontal ? dx : dy) * direction;
        const across = Math.abs(horizontal ? dy : dx);
        if (ahead <= 1 || (horizontal && across > origin.height / 2)) continue;
        const score = ahead + across * 0.6;
        if (score < best) { best = score; next = control; }
      }
      e.preventDefault();
      next?.focus();
    }
    window.addEventListener('keydown', navigate);
    return () => window.removeEventListener('keydown', navigate);
  }, [value, error, busy]);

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
      contentContainerStyle={{ paddingHorizontal: '6%', paddingVertical: (db ? 48 : 32) * scale, gap: (db ? 22 : 16) * scale }}
    >
      <View style={styles.row}>
        <Image
          style={{ width: 80 * scale, height: 80 * scale }}
          source={db ? require('../assets/brand/battlereef-mark.webp') : require('../assets/brand/app-icon.png')}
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
              accessibilityLabel={item.label + (latest ? `, ${latest.value} ${item.unit}` : ", no test yet")}
              accessibilityState={{ selected: selected === key }}
              {...focusProps(key)}
              onPress={() => {
                select(key);
                setValue('');
                setError('');
              }}
              style={[
                styles.box,
                { width: '32%', flexGrow: 1, padding: (db ? 20 : 14) * scale },
                selected === key && styles.active,
                focus === key && styles.focus,
              ]}
            >
              <Text style={label}>{selected === key ? '✓ ' : ''}{item.label}</Text>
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
        {db ? <TextInput
          {...focusProps('input')}
          style={[styles.box, label, { flex: 1, color: Brand.text }, focus === 'input' && styles.focus]}
          value={value}
          keyboardType="decimal-pad"
          accessibilityLabel="Test value"
          placeholder="Enter value"
          placeholderTextColor={Brand.textMuted}
          onChangeText={setValue}
        /> : (
          <Text accessibilityLiveRegion="polite" accessibilityLabel={field.label + " test value " + (value || "empty")} style={[label, {flex: 1, color: Brand.text}]}>
            {value || 'Select digits below'}
          </Text>
        )}
        <Pressable
          focusable
          {...focusProps('save')}
          accessibilityState={{ disabled: !id || busy, busy }}
          disabled={!id || busy}
          accessibilityRole="button"
          onPress={save}
          style={[styles.box, styles.active, focus === 'save' && styles.focus]}
        >
          <Text style={[label, { color: Brand.text }]}>Save test</Text>
        </Pressable>
      </View>
      {!db && (
        <View style={[styles.row, {gap: 8 * scale}]}>
          {['1','2','3','4','5','6','7','8','9','0','.','Delete'].map(key => (
            <Pressable key={key} focusable accessibilityLabel={key === '.' ? 'Decimal point' : key} accessibilityRole="button" {...focusProps(key)}
              onPress={() => {
                setError('');
                setValue(current => {
                  if (key === 'Delete') return current.slice(0,-1);
                  if (current.length >= 8 || (key === '.' && current.includes('.'))) return current;
                  return current === '' && key === '.' ? '0.' : current + key;
                });
              }}
              style={[styles.box,{flex:key === 'Delete' ? 2 : 1, padding:9*scale},focus===key && styles.focus]}>
              <Text style={[label,{textAlign:'center',color:Brand.text}]}>{key}</Text>
            </Pressable>
          ))}
        </View>
      )}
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
