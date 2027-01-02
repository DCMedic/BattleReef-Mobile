import { useTimestamp } from '@/components/app/date-controls';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { ReferenceField } from '@/components/app/reference-field';
import { Screen } from '@/components/app/screen';
import { InventoryPreview, InventorySubmit } from '@/components/app/inventory-submit';
import { Field } from '@/components/app/ui';
import type { Animal } from '@/data/catalog';
import { Brand } from '@/constants/theme';
import { livestockKinds, type LivestockKind } from '@/domain/models';
import { useAppData } from '@/providers/app-data-provider';

export default function NewLivestockScreen() {
  return <TankContent key={useAppData().selectedAquarium?.id}/>;
}
function TankContent() {
  const router = useRouter();
  const { addLivestock, selectedAquarium } = useAppData();
  const [name,setName]=useState(''); const [species,setSpecies]=useState(''); const [quantity,setQuantity]=useState('1');
  const [kind,setKind]=useState<LivestockKind>('fish'); const [note,setNote]=useState('');
  const [picked, setPicked] = useState<Animal | null>(null);
  function resetProfile() {
    if (picked) {
      if (species === picked.species) setSpecies('');
      if (kind === picked.kind) setKind('fish');
      setPicked(null);
    }
  }
  const stamp = useTimestamp('Acquired');
  const draft = { category: 'livestock' as const, name, species, quantity: Number(quantity) };
  async function save() {
    if (!stamp.valid) return;
    try {
      await addLivestock({ name, species, kind, quantity:Number(quantity), status:'active', acquiredAt:stamp.iso ?? new Date().toISOString(), note });
      router.back();
    } catch (error) { Alert.alert('Unable to add livestock', error instanceof Error ? error.message : 'Try again.'); }
  }
  return <Screen subtitle={selectedAquarium?.name} title="New livestock">
    <ReferenceField category="livestock" tank={selectedAquarium?.type} volumeGallons={selectedAquarium?.volumeGallons} value={name}
      onChange={text => {
        if (!text.trim()) resetProfile();
        setName(text);
      }}
      onCustom={resetProfile}
      onPick={item => {
        if (item.category !== 'livestock') return;
        setPicked(item);
        setName(item.name);
        setSpecies(item.species);
        setKind(item.kind);
      }} />
    <InventoryPreview draft={draft} />
    <Field label="Species (optional)" onChangeText={setSpecies} placeholder="Scientific name" value={species} />
    <Field keyboardType="number-pad" label="Quantity" onChangeText={setQuantity} value={quantity} />
    <Text style={styles.label}>Type</Text>
    <View style={styles.chips}>{livestockKinds.map(x=><Pressable key={x} accessibilityRole="button" accessibilityState={{ selected: kind === x }} onPress={()=>setKind(x)} style={[styles.chip,kind===x&&styles.active]}><Text style={[styles.chipText,kind===x&&styles.activeText]}>{x}</Text></Pressable>)}</View>
    <Field label="Notes (optional)" multiline onChangeText={setNote} placeholder="Source, size, compatibility notes…" value={note} />
    {stamp.control}
    <InventorySubmit draft={draft} disabled={!stamp.valid} save={save} discard={() => router.back()} />
  </Screen>;
}
const styles=StyleSheet.create({label:{color:Brand.text,fontSize:13,fontWeight:'800'},chips:{flexDirection:'row',flexWrap:'wrap',gap:8},chip:{minHeight:44,justifyContent:"center",paddingHorizontal:12,paddingVertical:9,borderRadius:11,backgroundColor:Brand.surface,borderWidth:1,borderColor:Brand.border},active:{backgroundColor:Brand.cyanSoft,borderColor:Brand.cyan},chipText:{color:Brand.textMuted,fontSize:12,fontWeight:'700',textTransform:'capitalize'},activeText:{color:Brand.cyan}});
