import { useState } from 'react';
import { Alert, Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { Brand } from '@/constants/theme';
import { reviewed, type Profile } from '@/data/catalog';
import { viewsFor } from '@/data/reference-photos';

function Source({ url, label }: { url: string; label: string }) {
  return <Pressable accessibilityRole="link" accessibilityHint="Opens an external website"
    style={styles.link} onPress={() => void Linking.openURL(url).catch(() =>
      Alert.alert('Unable to open source', 'Check your connection and try again.'))}>
    <Text style={styles.anchor}>{label} ↗</Text>
  </Pressable>;
}

export function ReferenceProfile({ item }: { item: Profile }) {
  return <ProfileDetails key={item.name} item={item} />;
}

function ProfileDetails({ item }: { item: Profile }) {
  const [view, setView] = useState(0);
  const care = item.category === 'livestock' ? item.care : undefined;
  const views = item.category === 'livestock' ? viewsFor(item.species) : [];
  const photo = views[view];
  const equipmentLabel = item.source.startsWith('https://www.bulkreefsupply.com/')
    ? 'Retailer specifications' : 'Manufacturer specifications';
  const domain = item.source.split('/')[2].replace(/^www\./, '');
  return <View style={styles.card}>
    {photo && <>
      {views.length > 1 && <Pressable accessibilityRole="button" style={styles.link}
        onPress={() => setView(index => (index + 1) % views.length)}>
        <Text style={styles.anchor}>Next photo · {view + 1} of {views.length}</Text>
      </Pressable>}
      <View style={{ width: '100%', aspectRatio: photo.ratio }}>
        <Image source={photo.image} accessible accessibilityLabel={(item.category === 'livestock' ? item.species : item.name) + ' reference photograph'}
        resizeMode="contain" style={{ width: '100%', height: '100%', borderRadius: 12 }} />
      </View>
      <Text accessibilityLiveRegion="polite" style={styles.small}>Species photo by {photo.author} · Wikimedia Commons</Text>
    </>}
    <Text accessibilityRole="header" style={styles.heading}>
      {item.category === 'equipment' ? equipmentLabel : care?.scope ?? 'Identification'}
    </Text>
    {item.category === 'equipment' ? <>
      <Text style={styles.body}>{item.manufacturer} · {item.model}</Text>
      <Text style={styles.body}>{item.detail}</Text>
      {item.specification && <Text style={styles.body}>{item.specification}</Text>}
    </> : <>
      <Text style={styles.body}>{item.habitat} · {item.kind}</Text>
      <Text style={styles.body}>{care?.text ?? 'Care guidance is not yet available for this entry.'}</Text>
    </>}
    <Text style={styles.small}>Sources · {reviewed} · Links require internet</Text>
    <View style={styles.links}>
      <Source url={item.source} label={domain} />
      {care && care.url !== item.source && <Source url={care.url} label="Care / safety source" />}
      {item.category === 'equipment' && item.manufacturerSource && <Source url={item.manufacturerSource} label="Manufacturer source" />}
      {photo && <>
        <Source url={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(photo.title)} label="Photo source" />
        <Source url={photo.terms} label={photo.license} />
      </>}
    </View>
  </View>;
}

const styles = StyleSheet.create({
  card: { gap: 8, paddingBottom: 8 },
  heading: { color: Brand.text, fontSize: 17, fontWeight: '800', marginTop: 4 },
  body: { color: Brand.text, fontSize: 16 },
  small: { color: Brand.textMuted, fontSize: 14 },
  links: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 16 },
  link: { minHeight: 44, justifyContent: 'center', maxWidth: '100%' },
  anchor: { fontSize: 15, color: Brand.cyan, textDecorationLine: 'underline' },
});
