import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, View } from 'react-native';

import { Field } from '@/components/app/ui';
import { Brand } from '@/constants/theme';
import { catalog, type Profile } from '@/data/catalog';
import { loadProfiles, matches } from '@/data/reference';
import type { AquariumType } from '@/domain/models';

type Props = {
  category: Profile['category'];
  tank?: AquariumType;
  value: string;
  onChange: (text: string) => void;
  onCustom: () => void;
  onPick: (item: Profile) => void;
};

export function ReferenceField({ category, tank, value, onChange, onCustom, onPick }: Props) {
  const db = useSQLiteContext();
  const [items, setItems] = useState(() => catalog.filter(p => p.category === category));
  const [open, setOpen] = useState(false);
  const [limit, setLimit] = useState(4);
  const livestock = category === 'livestock';

  useEffect(() => {
    let live = true;
    loadProfiles(db, category).then(rows => {
      if (live) setItems(rows);
    }).catch(() => {
      // The bundled edition remains searchable even if the cache is unavailable.
    });
    return () => { live = false; };
  }, [db, category]);

  const results = open ? matches(items, value, tank) : [];
  const close = () => { setOpen(false); Keyboard.dismiss(); };
  return <View style={styles.group}>
    <Field label={livestock ? 'Name' : 'Equipment name'} value={value}
      autoCorrect={false} maxLength={100}
      placeholder={livestock ? 'e.g. Yellow Tang' : 'e.g. Return Pump'}
      hint={livestock ? 'Search by common or scientific name, or enter your own.' :
        'Search by brand or model, or enter your own.'}
      onChangeText={text => { onChange(text); setOpen(!!text.trim()); setLimit(4); }} />
    {open && <View style={styles.results}>
      <Text accessibilityLiveRegion="polite" style={styles.caption}>
        {results.length ? 'Reference library · ' + results.length + (results.length === 1 ? ' match' : ' matches') : 'No library matches'}
      </Text>
      {results.slice(0, limit).map(item => {
        const detail = item.category === 'livestock' ? item.species + ' · ' + item.habitat : item.detail;
        return <Pressable key={item.name} accessibilityRole="button"
          accessibilityLabel={'Use ' + item.name + ', ' + detail}
          accessibilityHint="Fills in editable details for this item"
          style={({pressed}) => [styles.row, pressed && styles.pressed]}
          onPress={() => { onPick(item); close(); }}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.detail}>{detail}</Text>
        </Pressable>;
      })}
      {results.length > limit && <Pressable accessibilityRole="button" style={styles.row}
        onPress={() => setLimit(limit + 4)}><Text style={styles.action}>Show more matches</Text></Pressable>}
      <Pressable accessibilityRole="button" style={styles.row} onPress={() => { onCustom(); close(); }}>
        <Text style={styles.action}>Use custom name</Text>
      </Pressable>
    </View>}
  </View>;
}

const styles = StyleSheet.create({
  group: { gap: 8 },
  results: { backgroundColor: Brand.surface, borderRadius: 14, paddingHorizontal: 16 },
  caption: { color: Brand.textMuted, fontWeight: '700', fontSize: 14, paddingVertical: 12 },
  row: { minHeight: 48, justifyContent: 'center', gap: 4, paddingVertical: 12, borderTopWidth: 1, borderColor: Brand.border },
  pressed: { backgroundColor: Brand.cyanSoft },
  name: { color: Brand.text, fontSize: 16, fontWeight: '700' },
  detail: { color: Brand.textMuted, fontSize: 14 },
  action: { color: Brand.cyan, fontSize: 16, fontWeight: '700' },
});
