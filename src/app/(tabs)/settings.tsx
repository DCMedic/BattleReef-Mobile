import { cardLayout, textColumn } from '@/components/app/reflow';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, useWindowDimensions, Text, View, Alert, Platform } from 'react-native';

import { expo } from '../../../app.json';
import { Screen } from '@/components/app/screen';
import { Card } from '@/components/app/ui';
import { Brand } from '@/constants/theme';
import { useAppData } from '@/providers/app-data-provider';
import { exportBackup, exportReadingsCsv } from '@/services/data-export';

const roadmap = [
  { icon: 'phone-portrait-outline' as const, title: 'Standalone by design', body: 'Logging, maintenance, and insights work without aquarium hardware.' },
  { icon: 'cloud-offline-outline' as const, title: 'Offline first', body: 'Core records are stored locally and remain available without internet.' },
  { icon: 'sparkles-outline' as const, title: 'Future ecosystem integrations', body: 'Voice shortcuts and optional cloud services are under consideration.' },
  { icon: 'hardware-chip-outline' as const, title: 'Equipment control', body: 'This beta cannot pair with equipment or send commands.' },
];

export default function SettingsScreen() {
  const { fontScale, width } = useWindowDimensions();
  const { stack } = cardLayout(width, fontScale);
  const router = useRouter();
  const { deleteAquarium, loading, aquariums, getSelectedAquariumExportData, selectedAquarium } = useAppData();
  const [exporting, setExporting] = useState(false);

  const [deleting, setDeleting] = useState(false);

  function confirmDeletion() {
    if (!selectedAquarium || deleting || exporting || loading) return;
    const { id, name } = selectedAquarium;
    const message = `Permanently delete “${name}” and its records, reminders and app photos from this device? Export a backup first if you want to keep them. This cannot be undone.`;
    async function remove() {
      setDeleting(true);
      try {
        await deleteAquarium(id);
        router.replace('/');
      } catch {
        const detail = 'Check the selected aquarium and try again.';
        if (Platform.OS === 'web') window.alert(detail);
        else Alert.alert('Could not delete aquarium', detail);
      } finally {
        setDeleting(false);
      }
    }
    if (Platform.OS === 'web') {
      if (window.confirm(message)) void remove();
      return;
    }
    Alert.alert('Delete aquarium?', message, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => void remove() },
    ]);
  }

  async function runExport(kind: 'backup' | 'csv') {
    if (!selectedAquarium || exporting) return;
    setExporting(true);
    try {
      const exportData = await getSelectedAquariumExportData();
      if (kind === 'backup') {
        const missing = await exportBackup(exportData);
        if (missing) {
          const warning = `Photo records without image files: ${missing}. Keep the originals until you verify the backup.`;
          if (Platform.OS === 'web') window.alert(warning);
          else Alert.alert('Incomplete photo backup', warning);
        }
      } else await exportReadingsCsv(exportData);
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : 'Could not export BattleReef data.';
      if (Platform.OS === 'web') window.alert(message);
      else Alert.alert('Export unavailable', message);
    } finally {
      setExporting(false);
    }
  }

  return (
    <Screen subtitle={stack ? undefined : 'Aquariums, backups and beta information'} title="More">
      <Card>
        <View style={styles.brandRow}><Image source={require('@/assets/brand/tile-light.png')} accessibilityLabel="BattleReef" style={styles.mark} /></View>
        <View style={[styles.planRow, stack && { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}>
          <View><Text style={styles.planLabel}>CURRENT PLAN</Text><Text style={styles.planName}>Basic</Text></View>
          <View style={[styles.badge, stack && { alignSelf: 'flex-start' }]}><Text style={styles.badgeText}>BETA</Text></View>
        </View>
        <Text style={styles.planBody}>Core aquarium records, water-test logging, maintenance, target ranges, and transparent stability insights. No external-device control.</Text>
      </Card>

      <View style={[styles.sectionHeader, stack && { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}><Text accessibilityRole="header" style={[styles.sectionTitle, stack && { fontSize: 15 }]}>Aquariums</Text><Text style={styles.count}>{aquariums.length}</Text></View>
      <Pressable accessibilityRole="button" onPress={() => router.push('/aquarium/new')} style={[styles.menuRow, stack && { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}>
        <View style={[styles.menuIcon, stack && { display: 'none' }]}><Ionicons color={Brand.cyan} name="add" size={21} /></View>
        <View style={[styles.menuText, textColumn(stack)]}><Text style={[styles.menuTitle, stack && { fontSize: 13 }]}>Add aquarium</Text><Text style={styles.menuBody}>Create another independent record</Text></View>
        {!stack && <Ionicons color={Brand.textFaint} name="chevron-forward" size={19} />}
      </Pressable>
      {selectedAquarium ? (
        <Pressable accessibilityRole="button" onPress={() => router.push('/targets')} style={[styles.menuRow, stack && { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}>
          <View style={[styles.menuIcon, stack && { display: 'none' }]}><Ionicons color={Brand.cyan} name="options-outline" size={21} /></View>
          <View style={[styles.menuText, textColumn(stack)]}><Text style={[styles.menuTitle, stack && { fontSize: 13 }]}>Parameter targets</Text><Text style={styles.menuBody}>Customize target ranges for {selectedAquarium.name}</Text></View>
          {!stack && <Ionicons color={Brand.textFaint} name="chevron-forward" size={19} />}
        </Pressable>
      ) : null}

      {selectedAquarium ? (
        <Pressable accessibilityRole="button" onPress={() => router.push('/photos')} style={[styles.menuRow, stack && { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}>
          <View style={[styles.menuIcon, stack && { display: 'none' }]}><Ionicons color={Brand.cyan} name="images-outline" size={21} /></View>
          <View style={[styles.menuText, textColumn(stack)]}><Text style={[styles.menuTitle, stack && { fontSize: 13 }]}>Photo timeline</Text><Text style={styles.menuBody}>Visual history for {selectedAquarium.name}</Text></View>
          {!stack && <Ionicons color={Brand.textFaint} name="chevron-forward" size={19} />}
        </Pressable>
      ) : null}

      {selectedAquarium ? (
        <>
          <Text accessibilityRole="header" style={[styles.sectionTitle, stack && { fontSize: 15 }]}>Your data</Text>
          <Pressable accessibilityRole="button" accessibilityState={{ disabled: exporting || deleting }} disabled={exporting || deleting} onPress={() => void runExport('backup')} style={[styles.menuRow, stack && { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}>
            <View style={[styles.menuIcon, stack && { display: 'none' }]}><Ionicons color={Brand.cyan} name="archive-outline" size={21} /></View>
            <View style={[styles.menuText, textColumn(stack)]}><Text style={[styles.menuTitle, stack && { fontSize: 13 }]}>Export BattleReef backup</Text><Text style={styles.menuBody}>Versioned full backup of records and managed photo files for {selectedAquarium.name}</Text></View>
            <Ionicons color={Brand.textFaint} name="share-outline" size={19} />
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityState={{ disabled: exporting || deleting }} disabled={exporting || deleting} onPress={() => void runExport('csv')} style={[styles.menuRow, stack && { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}>
            <View style={[styles.menuIcon, stack && { display: 'none' }]}><Ionicons color={Brand.cyan} name="document-text-outline" size={21} /></View>
            <View style={[styles.menuText, textColumn(stack)]}><Text style={[styles.menuTitle, stack && { fontSize: 13 }]}>Export water tests as CSV</Text><Text style={styles.menuBody}>Portable spreadsheet-friendly history with values, timestamps, sources, and notes</Text></View>
            <Ionicons color={Brand.textFaint} name="share-outline" size={19} />
          </Pressable>
        </>
      ) : null}
      <Pressable accessibilityRole="button" onPress={() => router.push('/backup/restore')} style={[styles.menuRow, stack && { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}>
        <View style={[styles.menuIcon, stack && { display: 'none' }]}><Ionicons color={Brand.cyan} name="cloud-upload-outline" size={21} /></View>
        <View style={[styles.menuText, textColumn(stack)]}><Text style={[styles.menuTitle, stack && { fontSize: 13 }]}>Restore BattleReef backup</Text><Text style={styles.menuBody}>Validate and import a BattleReef archive as a separate aquarium</Text></View>
        {!stack && <Ionicons color={Brand.textFaint} name="chevron-forward" size={19} />}
      </Pressable>
      <Text style={styles.dataNote}>Full backups include readable BattleReef-managed photo files plus their metadata. Missing or legacy photo references remain represented and are reported during restore.</Text>
      {selectedAquarium ? (
        <Pressable accessibilityRole="button" accessibilityLabel={`Delete aquarium, ${selectedAquarium.name}`}
          accessibilityHint="Opens a confirmation before permanent deletion"
          accessibilityState={{ disabled: loading || exporting || deleting, busy: deleting }}
          disabled={loading || exporting || deleting} onPress={confirmDeletion} style={[styles.menuRow, stack && { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}>
          <Ionicons accessible={false} name="trash-outline" size={24} color={Brand.red} />
          <View style={[styles.menuText, textColumn(stack)]}>
            <Text style={[styles.menuTitle, { color: Brand.red }]}>{deleting ? 'Deleting…' : 'Delete aquarium'}</Text>
            <Text style={styles.menuBody}>{selectedAquarium.name}</Text>
          </View>
        </Pressable>
      ) : null}

      <Text accessibilityRole="header" style={[styles.sectionTitle, stack && { fontSize: 15 }]}>About this beta</Text>
      {roadmap.map((item) => (
        <View key={item.title} style={[styles.menuRow, stack && { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}>
          <View style={[styles.menuIcon, stack && { display: 'none' }]}><Ionicons color={Brand.cyan} name={item.icon} size={21} /></View>
          <View style={[styles.menuText, textColumn(stack)]}><Text style={[styles.menuTitle, stack && { fontSize: 13 }]}>{item.title}</Text><Text style={styles.menuBody}>{item.body}</Text></View>
        </View>
      ))}

      <Text style={styles.version}>BattleReef Mobile · Beta {expo.version} ({Platform.OS === 'android' ? expo.android.versionCode : expo.ios.buildNumber})</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  brandRow: { alignItems: 'center', paddingVertical: 8 },
  mark: { width: 72, height: 72, resizeMode: 'contain', borderRadius: 16 },
  planRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 },
  planLabel: { color: Brand.textFaint, fontSize: 10, fontWeight: '900', letterSpacing: 1.5 },
  planName: { color: Brand.text, fontSize: 22, fontWeight: '900', marginTop: 3 },
  badge: { backgroundColor: Brand.cyanSoft, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 },
  badgeText: { color: Brand.cyan, fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  planBody: { color: Brand.textMuted, fontSize: 13, lineHeight: 19, marginTop: 12 },
  sectionHeader: { gap: 8, flexWrap: 'wrap', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { color: Brand.text, fontSize: 18, fontWeight: '800', marginTop: 2 },
  count: { color: Brand.cyan, fontSize: 13, fontWeight: '900' },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 13, backgroundColor: Brand.surface, borderColor: Brand.border, borderWidth: 1, borderRadius: 17, padding: 14 },
  menuIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: Brand.cyanSoft, alignItems: 'center', justifyContent: 'center' },
  menuText: { maxWidth: '100%' },
  menuTitle: { color: Brand.text, fontSize: 14, fontWeight: '800' },
  menuBody: { color: Brand.textMuted, fontSize: 12, lineHeight: 17, marginTop: 3 },
  dataNote: { color: Brand.textFaint, fontSize: 11, lineHeight: 17, paddingHorizontal: 3 },
  version: { color: Brand.textFaint, fontSize: 11, textAlign: 'center', marginTop: 10 },
});
