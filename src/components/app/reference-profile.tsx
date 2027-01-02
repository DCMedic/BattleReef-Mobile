import { useState } from 'react';
import { Alert, Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { Brand } from '@/constants/theme';
import { tankmateWarnings } from '@/data/tankmates';
import { useAppData } from '@/providers/app-data-provider';
import { tankAdvisory } from '@/data/compatibility';
import { identityReviews } from '@/data/registry-edition';
import { speciesEvidence } from '@/data/species-evidence';
import { careContext } from '@/data/care-context';
import type { AquariumType } from '@/domain/models';
import { reviewed, type Profile } from '@/data/catalog';
import { viewsFor } from '@/data/reference-photos';

function Source({ url, label }: { url: string; label: string }) {
  return <Pressable accessibilityRole="link" accessibilityHint="Opens an external website"
    style={styles.link} onPress={() => void Linking.openURL(url).catch(() =>
      Alert.alert('Unable to open source', 'Check your connection and try again.'))}>
    <Text style={styles.anchor}>{label} ↗</Text>
  </Pressable>;
}

type Props = { item: Profile; tank?: AquariumType; volumeGallons?: number };

export function ReferenceProfile(props: Props) {
  return <ProfileDetails key={props.item.name} {...props} />;
}

function ProfileDetails({ item, tank, volumeGallons }: Props) {
  const { selectedAquarium, livestock } = useAppData();
  const conflicts = item.category === 'livestock' && selectedAquarium
    ? tankmateWarnings(item, selectedAquarium.id, livestock) : [];
  const advisory = item.category === 'livestock' ? tankAdvisory(item, tank, volumeGallons) : null;
  const evidence = item.category === 'livestock' ? speciesEvidence(item) : undefined;
  const context = item.category === 'livestock' ? careContext(item) : null;
  const [view, setView] = useState(0);
  const care = item.category === 'livestock' ? item.care : undefined;
  const views = item.category === 'livestock' ? viewsFor(item.species) : [];
  const photo = views[view];
  const review = item.category === 'livestock' ? identityReviews[item.species] : undefined;
  const provider = photo?.title.startsWith('https://www.gbif.org/occurrence/') ? 'GBIF'
    : photo?.title.startsWith('https://www.inaturalist.org/photos/') ? 'iNaturalist'
    : photo?.title.startsWith('https://aquariumplantdb.com/photos/') ? 'AquariumPlantDB'
    : photo?.title.startsWith('https://www.flickr.com/photos/') ? 'Flickr'
    : 'Wikimedia Commons';
  const equipmentLabel = item.source.startsWith('https://www.bulkreefsupply.com/')
    ? 'Retailer specifications' : 'Manufacturer specifications';
  const domain = item.source.split('/')[2].replace(/^www\./, '');
  return <View style={styles.card}>
    {(advisory || conflicts.length > 0) && <View style={styles.advisory}>
      <Text accessibilityRole="header" style={styles.heading}>{conflicts.length ? 'Check before adding' : advisory?.heading}</Text>
       {advisory && <Text style={styles.body}>{advisory.text}</Text>}
      {conflicts.map(reason => <Text key={reason} style={styles.body}>{reason}</Text>)}
      <Text style={styles.small}>Only selected tankmate risks are checked. Verify adult size and behavior separately. No stocking approval is implied.</Text>
    </View>}
    {!photo && item.category === 'livestock' && (
      <Text style={styles.small}>{review
        ? 'Photo withheld until the identification is confirmed.'
        : 'No verified photo for this entry. Check the source before identifying an animal or variety.'}</Text>
    )}
    {photo && <>
      {photo.specimen && <Text style={styles.small}>Preserved specimen · Live color and form may differ.</Text>}
      {views.length > 1 && <Pressable accessibilityRole="button" style={styles.link}
        onPress={() => setView(index => (index + 1) % views.length)}>
        <Text style={styles.anchor}>Next photo · {view + 1} of {views.length}</Text>
      </Pressable>}
      <View style={{ width: '100%', aspectRatio: photo.ratio }}>
        <Image source={photo.image} accessible accessibilityLabel={(item.category === 'livestock' ? item.species : item.name) + ' reference photograph'}
        resizeMode="contain" style={{ width: '100%', height: '100%', borderRadius: 12 }} />
      </View>
      <Text accessibilityLiveRegion="polite" style={styles.small}>{photo.specimen ? 'Preserved specimen' : 'Species photo'} by {photo.author} · {provider}</Text>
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
    {evidence?.note && <Text style={styles.body}>{evidence.note}</Text>}
    {evidence?.example && <>
      <Text accessibilityRole="header" style={styles.heading}>Supplier care example</Text>
      <Text style={styles.body}>{evidence.example}</Text>
      <Text style={styles.small}>From {evidence.supplier}. Check the exact variety and conditions before changing your tank.</Text>
    </>}
    {context && <>
      <Text accessibilityRole="header" style={styles.heading}>{context.scope === 'Water quality only' && (evidence?.example || evidence?.note) ? 'Water quality' : context.scope}</Text>
      <Text style={styles.body}>{context.text}</Text>
      {context.diet && <Text style={styles.body}>Wild diet examples · {context.diet}. Confirm a captive diet separately.</Text>}
      {context.environment && <Text style={styles.small}>FishBase environment · {context.environment}{'\n'}Reported observations only. Do not use as tank settings.</Text>}
    </>}
    <Text style={styles.small}>Sources · {reviewed} · Links require internet</Text>
    <View style={styles.links}>
      <Source url={item.source} label={domain} />
      {evidence?.listingUrl && <Source url={evidence.listingUrl} label={evidence.supplier + ' listing'} />}
      {evidence?.guideUrl && <Source url={evidence.guideUrl} label={evidence.guide + ' profile'} />}
      {item.category === 'livestock' && item.species === 'Heterocentrotus mammilatus' &&
        <Source url="https://sealifebase.org/Nomenclature/SynonymsList.php?genusname=Heterocentrotus&id=50330&lang=spanish&speciesname=mamillatus&syncode=198769" label="SeaLifeBase synonym" />}
      {item.category === 'livestock' && item.species === 'Valencienna bella' &&
        <Source url="https://www.marinespecies.org/aphia.php?p=taxdetails&id=277028" label="WoRMS spelling" />}
      {item.category === 'livestock' && item.species === 'Astraea tecta' &&
        <Source url="https://www.dutchcaribbeanspecies.org/linnaeus_ng/app/views/species/name.php?id=99437" label="Dutch Caribbean register" />}
      {review && <Source url={review.source} label="Name evidence" />}
      {review?.aphia && <Source url={'https://www.marinespecies.org/aphia.php?p=taxdetails&id=' + review.aphia} label="WoRMS reference" />}
      {context && <Source url={context.url} label={context.scope + ' guide'} />}
      {item.category === 'livestock' && item.species === 'Echinaster echinophorus' &&
        <Source url="https://www.gbif.org/species/2273630" label="GBIF identity" />}
      {care && care.url !== item.source && <Source url={care.url} label="Care / safety source" />}
      {item.category === 'equipment' && item.manufacturerSource && <Source url={item.manufacturerSource} label="Manufacturer source" />}
      {photo && <>
        <Source url={provider !== 'Wikimedia Commons' ? photo.title : 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(photo.title)} label="Photo source" />
        <Source url={photo.terms} label={photo.license} />
      </>}
    </View>
  </View>;
}

const styles = StyleSheet.create({
  advisory: { gap: 8, borderLeftWidth: 3, borderLeftColor: Brand.cyan, paddingLeft: 12, marginBottom: 8 },
  card: { gap: 8, paddingBottom: 8 },
  heading: { color: Brand.text, fontSize: 17, fontWeight: '800', marginTop: 4 },
  body: { color: Brand.text, fontSize: 16 },
  small: { color: Brand.textMuted, fontSize: 14 },
  links: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 16 },
  link: { minHeight: 44, justifyContent: 'center', maxWidth: '100%' },
  anchor: { fontSize: 15, color: Brand.cyan, textDecorationLine: 'underline' },
});
