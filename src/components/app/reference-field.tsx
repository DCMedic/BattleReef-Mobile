import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Image, Keyboard, Pressable, StyleSheet, Text, View } from 'react-native';

import { ReferenceProfile } from '@/components/app/reference-profile';
import { photos } from '@/data/reference-photos';
import { Field } from '@/components/app/ui';
import { Brand } from '@/constants/theme';
import { catalog, type Profile } from '@/data/catalog';
import { loadProfiles, matches } from '@/data/reference';
import type { AquariumType } from '@/domain/models';

type Props = {
  category: Profile['category'];
  tank?: AquariumType;
  volumeGallons?: number;
  value: string;
  onChange: (text: string) => void;
  onCustom: () => void;
  onPick: (item: Profile) => void;
};

export function ReferenceField({ category, tank, volumeGallons, value, onChange, onCustom, onPick }: Props) {
  const db = useSQLiteContext();
  const [items, setItems] = useState(() => catalog.filter(p => p.category === category));
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState('');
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
      onChangeText={text => { onChange(text); setOpen(!!text.trim()); setLimit(4); setExpanded(''); }} />
    {open && <View style={styles.results}>
      <Text accessibilityLiveRegion="polite" style={styles.caption}>
        {results.length ? 'Reference library · ' + results.length + (results.length === 1 ? ' match' : ' matches') : 'No library matches'}
      </Text>
      {results.slice(0, limit).map(item => {
        const detail = item.category === 'livestock' ? item.species + ' · ' + item.habitat : item.detail;
        const photo = item.category === 'livestock' ? photos[item.species] : undefined;
        const active = expanded === item.name;
        const useItem = () => { onPick(item); close(); };
        return <View key={item.name} style={styles.match}>
          <Pressable accessibilityRole="button" accessibilityLabel={'Use ' + item.name + ', ' + detail}
            accessibilityHint="Fills in editable details for this item"
            style={({pressed}) => [styles.identity, pressed && styles.pressed]} onPress={useItem}>
            {photo && !active && <Image source={photo.image} accessible={false} style={styles.preview} />}
            <View style={styles.copy}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.detail}>{detail}</Text>
            </View>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityState={{ expanded: active }}
            accessibilityLabel={(active ? 'Hide profile for ' : 'View profile for ') + item.name}
            onPress={() => { Keyboard.dismiss(); setExpanded(active ? '' : item.name); }} style={styles.toggle}>
            <Text style={styles.action}>{active ? 'Hide profile' : 'View profile'}</Text>
          </Pressable>
          {active && <>
            <ReferenceProfile item={item} tank={tank} volumeGallons={volumeGallons} />
            <Pressable accessibilityRole="button" style={styles.choose} onPress={useItem}>
              <Text style={styles.chooseText}>Use this profile</Text>
            </Pressable>
          </>}
        </View>;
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
  match: { borderTopWidth: 1, borderColor: Brand.border, paddingTop: 12, paddingBottom: 4 },
  identity: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44, flexWrap: 'wrap' },
  copy: { flexGrow: 1, flexShrink: 1, flexBasis: 152, gap: 4 },
  preview: { width: 60, height: 52, borderRadius: 10 },
  toggle: { minHeight: 44, justifyContent: 'center' },
  choose: { padding: 12, backgroundColor: Brand.cyan, borderRadius: 12, marginBottom: 12, minHeight: 48, justifyContent: 'center' },
  chooseText: { fontWeight: '800', color: Brand.background, fontSize: 16, textAlign: 'center' },
  pressed: { backgroundColor: Brand.cyanSoft },
  name: { color: Brand.text, fontSize: 16, fontWeight: '700' },
  detail: { color: Brand.textMuted, fontSize: 14 },
  action: { color: Brand.cyan, fontSize: 16, fontWeight: '700' },
});
