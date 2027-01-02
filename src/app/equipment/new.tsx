import { useTimestamp } from '@/components/app/date-controls';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { ReferenceField } from '@/components/app/reference-field';
import { Screen } from '@/components/app/screen';
import { InventoryPreview, InventorySubmit } from '@/components/app/inventory-submit';
import { Field } from '@/components/app/ui';
import type { Hardware } from '@/data/catalog';
import { Brand } from '@/constants/theme';
import { equipmentKinds, type EquipmentKind } from '@/domain/models';
import { useAppData } from '@/providers/app-data-provider';

export default function NewEquipmentScreen() {
  return <TankContent key={useAppData().selectedAquarium?.id}/>;
}
function TankContent() {
  const router=useRouter(); const { addEquipment, selectedAquarium }=useAppData();
  const [name,setName]=useState(''); const [manufacturer,setManufacturer]=useState(''); const [model,setModel]=useState('');
  const [kind,setKind]=useState<EquipmentKind>('pump'); const [note,setNote]=useState('');
  const [picked, setPicked] = useState<Hardware | null>(null);
  function resetProfile() {
    if (picked) {
      if (manufacturer === picked.manufacturer) setManufacturer('');
      if (model === picked.model) setModel('');
      if (kind === picked.kind) setKind('pump');
      setPicked(null);
    }
  }
  const stamp=useTimestamp('Installed');
  const draft = { category: 'equipment' as const, name, manufacturer, model };
  async function save(){
    if (!stamp.valid) return;
    try{
      await addEquipment({name,manufacturer,model,kind,status:'active',installedAt:stamp.iso ?? new Date().toISOString(),warrantyEndsAt:null,note});
      router.back();
    }catch(error){Alert.alert('Unable to add equipment',error instanceof Error?error.message:'Try again.');}
  }
  return <Screen subtitle={selectedAquarium?.name} title="New equipment">
    <ReferenceField category="equipment" tank={selectedAquarium?.type} value={name}
      onChange={text => {
        if (!text.trim()) resetProfile();
        setName(text);
      }}
      onCustom={resetProfile}
      onPick={item => {
        if (item.category !== 'equipment') return;
        setPicked(item);
        setName(item.name);
        setManufacturer(item.manufacturer); setModel(item.model);
        setKind(item.kind);
      }} />
    <InventoryPreview draft={draft} />
    <Field label="Manufacturer (optional)" onChangeText={setManufacturer} placeholder="Manufacturer" value={manufacturer}/>
    <Field label="Model (optional)" onChangeText={setModel} placeholder="Model" value={model}/>
    <Text style={styles.label}>Type</Text>
    <View style={styles.chips}>{equipmentKinds.map(x=><Pressable key={x} accessibilityRole="button" accessibilityState={{ selected: kind === x }} onPress={()=>setKind(x)} style={[styles.chip,kind===x&&styles.active]}><Text style={[styles.chipText,kind===x&&styles.activeText]}>{x}</Text></Pressable>)}</View>
    <Field label="Notes (optional)" multiline onChangeText={setNote} placeholder="Serial, settings, service notes…" value={note}/>
    {stamp.control}
    <InventorySubmit draft={draft} disabled={!stamp.valid} save={save} discard={() => router.back()} />
  </Screen>;
}
const styles=StyleSheet.create({label:{color:Brand.text,fontSize:13,fontWeight:'800'},chips:{flexDirection:'row',flexWrap:'wrap',gap:8},chip:{minHeight:44,justifyContent:"center",paddingHorizontal:12,paddingVertical:9,borderRadius:11,backgroundColor:Brand.surface,borderWidth:1,borderColor:Brand.border},active:{backgroundColor:Brand.cyanSoft,borderColor:Brand.cyan},chipText:{color:Brand.textMuted,fontSize:12,fontWeight:'700',textTransform:'capitalize'},activeText:{color:Brand.cyan}});
