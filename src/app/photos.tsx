import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/app/screen';
import { EmptyState, PrimaryButton } from '@/components/app/ui';
import { Brand } from '@/constants/theme';
import { useAppData } from '@/providers/app-data-provider';
import { formatWhen } from '@/utils/format';

export default function PhotosScreen() {
  const router = useRouter();
  const { livestock, markPhotoMissing, photos, selectedAquarium } = useAppData();

  return (
    <Screen
      action={selectedAquarium ? (
        <Pressable accessibilityLabel="Add photo" onPress={() => router.push('/photo/new')} style={styles.add}>
          <Ionicons color={Brand.cyan} name="add" size={24} />
        </Pressable>
      ) : undefined}
      subtitle={selectedAquarium ? `${selectedAquarium.name} · visual history` : 'Aquarium visual history'}
      title="Photos">
      {photos.some(photo => photo.mediaState === 'missing' && photo.storageKey) && (
        <PrimaryButton label="Repair from a matching backup" onPress={() => router.push('/backup/restore')} />
      )}
      {selectedAquarium && photos.filter((photo) => photo.mediaState !== 'missing').length >= 2 ? (
        <Pressable onPress={() => router.push('/photo/compare')} style={styles.compareAction}>
          <View style={styles.compareIcon}><Ionicons color={Brand.cyan} name="git-compare-outline" size={21} /></View>
          <View style={styles.compareText}>
            <Text style={styles.compareTitle}>Compare progress</Text>
            <Text style={styles.compareBody}>Place two photos side by side to inspect visual change over time.</Text>
          </View>
          <Ionicons color={Brand.textFaint} name="chevron-forward" size={18} />
        </Pressable>
      ) : null}
      {!selectedAquarium ? (
        <EmptyState body="Create an aquarium before building a photo timeline." icon="images-outline" title="No aquarium selected" />
      ) : photos.length === 0 ? (
        <EmptyState
          action={<PrimaryButton icon="camera-outline" label="Add first photo" onPress={() => router.push('/photo/new')} />}
          body="Build a visual record of the aquarium and optionally link photos to livestock."
          icon="images-outline"
          title="Start a photo timeline"
        />
      ) : (
        <View style={styles.grid}>
          {photos.map((photo) => {
            const linked = livestock.find((item) => item.id === photo.linkedLivestockId);
            return (
              <View key={photo.id} style={styles.card}>
                {photo.mediaState === 'missing' ? (
                  <View style={styles.missing}>
                    <Ionicons color={Brand.amber} name="image-outline" size={28} />
                    <Text style={styles.missingText}>Media unavailable</Text>
                  </View>
                ) : (
                  <Image
                    onError={() => void markPhotoMissing(photo.id)}
                    source={{ uri: photo.uri }}
                    style={styles.image}
                  />
                )}
                <View style={styles.body}>
                  <Text style={styles.date}>{formatWhen(photo.capturedAt)}</Text>
                  {linked ? <Text style={styles.linked}>Linked to {linked.name}</Text> : null}
                  <Text style={[styles.storage, photo.mediaState === 'missing' && styles.storageWarning]}>
                    {photo.mediaState === 'managed' ? 'Managed on device' : photo.mediaState === 'legacy' ? 'Legacy local reference' : 'File missing'}
                  </Text>
                  {photo.caption ? <Text numberOfLines={3} style={styles.caption}>{photo.caption}</Text> : null}
                </View>
              </View>
            );
          })}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  add: { width: 44, height: 44, borderRadius: 14, backgroundColor: Brand.surface, borderWidth: 1, borderColor: Brand.border, alignItems: 'center', justifyContent: 'center' },
  compareAction: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 14, borderRadius: 16, backgroundColor: Brand.cyanSoft, borderWidth: 1, borderColor: Brand.border },
  compareIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: Brand.surface, alignItems: 'center', justifyContent: 'center' },
  compareText: { flex: 1, gap: 2 },
  compareTitle: { color: Brand.text, fontSize: 13, fontWeight: '900' },
  compareBody: { color: Brand.textMuted, fontSize: 10, lineHeight: 15 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { width: '48%', flexGrow: 1, maxWidth: 360, backgroundColor: Brand.surface, borderRadius: 17, borderWidth: 1, borderColor: Brand.border, overflow: 'hidden' },
  image: { width: '100%', aspectRatio: 1.15, backgroundColor: Brand.surfaceRaised },
  missing: { width: '100%', aspectRatio: 1.15, backgroundColor: Brand.surfaceRaised, alignItems: 'center', justifyContent: 'center', gap: 7 },
  missingText: { color: Brand.amber, fontSize: 11, fontWeight: '800' },
  body: { padding: 11, gap: 4 },
  date: { color: Brand.text, fontSize: 12, fontWeight: '800' },
  linked: { color: Brand.cyan, fontSize: 10, fontWeight: '700' },
  storage: { color: Brand.green, fontSize: 9, fontWeight: '800' },
  storageWarning: { color: Brand.amber },
  caption: { color: Brand.textMuted, fontSize: 11, lineHeight: 16 },
});
