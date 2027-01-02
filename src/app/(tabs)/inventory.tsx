import { cardLayout, textColumn } from '@/components/app/reflow';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, useWindowDimensions, Text, View } from 'react-native';

import { Screen } from '@/components/app/screen';
import { EmptyState, PrimaryButton } from '@/components/app/ui';
import { Brand } from '@/constants/theme';
import { useAppData } from '@/providers/app-data-provider';
import { formatWhen } from '@/utils/format';

const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

export default function InventoryScreen() {
  const { fontScale, width } = useWindowDimensions();
  const { stack, pair } = cardLayout(width, fontScale);
  const router = useRouter();
  const { equipment, livestock, selectedAquarium } = useAppData();

  const active=livestock.filter(item=>item.status==='active');
  const quantity=active.reduce((n,item)=>n+item.quantity,0);
  const unit=active.every(item=>item.kind==='fish') ? (quantity===1?'animal':'animals') : (quantity===1?'individual':'individuals');
  return (
    <Screen subtitle={selectedAquarium ? selectedAquarium.name : 'Tank assets and inhabitants'} title="Inventory">
      {!selectedAquarium ? (
        <EmptyState body="Create an aquarium before building its inventory." icon="cube-outline" title="No aquarium selected" />
      ) : (
        <>
          <View style={[styles.actions, pair && { flexDirection: 'row' }]}>
            <View style={pair ? textColumn(false) : undefined}><PrimaryButton icon="fish-outline" label="Add livestock" onPress={() => router.push('/livestock/new')} /></View>
            <View style={pair ? textColumn(false) : undefined}><PrimaryButton icon="hardware-chip-outline" label="Add equipment" onPress={() => router.push('/equipment/new')} /></View>
          </View>

          <View style={[styles.sectionHeader, stack && { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}><Text accessibilityRole="header" style={[styles.sectionTitle, stack && { fontSize: 15 }]}>Livestock</Text><Text style={[styles.count, stack ? { width: '100%' } : { flexShrink: 1, minWidth: 0 }]}>{livestock.length} livestock {livestock.length===1?'record':'records'}{stack ? '\n' : ' · '}{quantity} active {unit}</Text></View>
          {livestock.length === 0 ? <EmptyState body="Track fish, coral, invertebrates, plants, and other inhabitants." icon="fish-outline" title="No livestock yet" /> :
            livestock.map((item) => (
              <Pressable accessibilityRole="button" key={item.id} onPress={() => router.push({ pathname: '/livestock/[id]', params: { id: item.id } })} style={[styles.row, stack && { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}>
                <View style={styles.icon}><Ionicons color={Brand.cyan} name="fish-outline" size={21} /></View>
                <View style={[styles.body, textColumn(stack)]}>
                  <Text style={styles.title}>{item.name}{item.quantity > 1 ? ` ×${item.quantity}` : ''}</Text>
                  <Text style={styles.meta}>{item.species || title(item.kind)} · {title(item.status)}{item.acquiredAt ? ` · Acquired ${formatWhen(item.acquiredAt)}` : ''}</Text>
                </View>
              </Pressable>
            ))}

          <View style={[styles.sectionHeader, stack && { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}><Text accessibilityRole="header" style={[styles.sectionTitle, stack && { fontSize: 15 }]}>Equipment</Text><Text style={styles.count}>{equipment.length}</Text></View>
          {equipment.length === 0 ? <EmptyState body="Track pumps, lights, heaters, filtration, monitors, and other equipment." icon="hardware-chip-outline" title="No equipment yet" /> :
            equipment.map((item) => (
              <Pressable accessibilityRole="button" accessibilityLabel={[item.name, item.manufacturer, item.model, title(item.kind), title(item.status), item.warrantyEndsAt && 'Warranty ends ' + formatWhen(item.warrantyEndsAt)].filter(Boolean).join(', ')} accessibilityHint="Opens equipment details and lifecycle options" key={item.id} onPress={() => router.push({ pathname: '/equipment/[id]', params: { id: item.id } })} style={[styles.row, stack && { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}>
                <View style={styles.icon}><Ionicons color={Brand.cyan} name="hardware-chip-outline" size={21} /></View>
                <View style={[styles.body, textColumn(stack)]}>
                  <Text style={styles.title}>{item.name}</Text>
                  <Text style={styles.meta}>{[item.manufacturer, item.model, title(item.kind), title(item.status)].filter(Boolean).join(' · ')}</Text>
                  {item.warrantyEndsAt ? <Text style={styles.warranty}>Warranty ends {formatWhen(item.warrantyEndsAt)}</Text> : null}
                </View>
              </Pressable>
            ))}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: { gap: 10 },
  sectionHeader: { gap: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  sectionTitle: { color: Brand.text, fontSize: 19, fontWeight: '800' },
  count: { maxWidth: '100%', color: Brand.cyan, fontSize: 12, fontWeight: '900' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Brand.surface, borderColor: Brand.border, borderWidth: 1, borderRadius: 17, padding: 14 },
  icon: { width: 42, height: 42, borderRadius: 13, backgroundColor: Brand.cyanSoft, alignItems: 'center', justifyContent: 'center' },
  body: { maxWidth: '100%' },
  title: { color: Brand.text, fontSize: 15, fontWeight: '800' },
  meta: { color: Brand.textMuted, fontSize: 11, lineHeight: 16, marginTop: 3 },
  warranty: { color: Brand.amber, fontSize: 10, marginTop: 4 },
});
