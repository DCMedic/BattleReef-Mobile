import { useRef, useState } from 'react';
import { Keyboard, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Brand } from '@/constants/theme';
import { inventoryCheck } from '@/data/inventory-check';
import { useAppData } from '@/providers/app-data-provider';
import { PrimaryButton } from './ui';

type Props = {
  draft: Parameters<typeof inventoryCheck>[0];
  disabled: boolean;
  save: () => Promise<void>;
  discard: () => void;
};

export function InventoryPreview({ draft }: Pick<Props, 'draft'>) {
  const { selectedAquarium: tank, livestock, loading, dataError } = useAppData();
  if (!tank || loading || dataError || !draft.name.trim()) return null;
  const check = inventoryCheck(draft, tank, livestock);
  if (!check) return null;
  return (
    <View testID="inventory-preview" accessibilityLiveRegion="polite" style={s.preview}>
      <Text accessibilityRole="header" style={s.heading}>Compatibility warning</Text>
      <Text style={s.subject}>{check.name} · {tank.name}</Text>
      {check.reasons.map(reason => <Text key={reason} style={s.reason}>{reason}</Text>)}
    </View>
  );
}

export function InventorySubmit({ draft, disabled, save, discard }: Props) {
  const { selectedAquarium: tank, livestock, loading, dataError } = useAppData();
  const [warning, setWarning] = useState<ReturnType<typeof inventoryCheck>>(null);
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const label = draft.category === 'equipment' ? 'Add equipment' : 'Add livestock';
  async function submit(override = false) {
    if (!tank || loading || dataError || disabled || lock.current) return;
    Keyboard.dismiss();
    const check = inventoryCheck(draft, tank, livestock);
    if (check && (!override || JSON.stringify(check) !== JSON.stringify(warning))) {
      setWarning(check);
      return;
    }
    lock.current = true;
    setBusy(true);
    setWarning(null);
    try {
      await save();
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  const edit = () => setWarning(null);
  return <>
    <PrimaryButton label={label} disabled={disabled || busy || !tank || loading || !!dataError} onPress={() => void submit()} />
    {draft.category === 'livestock' && <Text style={s.note}>Checks cover selected species only. No warning does not guarantee compatibility.</Text>}
    {warning && tank && (
      <Modal transparent visible animationType="none" onRequestClose={edit}>
        <SafeAreaView style={s.overlay}>
          <View style={s.panel} accessibilityViewIsModal>
            <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
              <Text accessibilityRole="header" style={s.title}>Check before adding</Text>
              <Text style={s.subject}>{warning.name} · {tank.name}</Text>
              <View accessibilityRole="alert" style={s.reasons}>
                {warning.reasons.map(reason => <Text key={reason} style={s.reason}>{reason}</Text>)}
              </View>
              <Text style={s.note}>Add Anyway saves this record. Discard closes the form without saving.</Text>
              <PrimaryButton label="Keep Editing" onPress={edit} />
              <Pressable accessibilityRole="button" style={s.action} onPress={() => void submit(true)}>
                <Text style={s.override}>Add Anyway</Text>
              </Pressable>
              <Pressable accessibilityRole="button" style={s.cancel} onPress={discard}>
                <Text style={s.discard}>Discard</Text>
              </Pressable>
            </ScrollView>
          </View>
        </SafeAreaView>
      </Modal>
    )}
  </>;
}

const s = StyleSheet.create({
  preview: { backgroundColor: Brand.surface, borderLeftWidth: 4, borderColor: Brand.amber, padding: 16, gap: 8, borderRadius: 12 },
  heading: { fontSize: 18, fontWeight: '700', color: Brand.text },
  overlay: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,8,16,0.78)', padding: 16 },
  panel: { width: '100%', maxWidth: 480, maxHeight: '100%', borderRadius: 20, overflow: 'hidden', backgroundColor: Brand.surface, borderWidth: 1, borderColor: Brand.border },
  content: { padding: 20, gap: 12 },
  title: { fontWeight: '800', fontSize: 22, color: Brand.text },
  subject: { color: Brand.textMuted, fontSize: 16, lineHeight: 22, fontWeight: '600' },
  reasons: { borderLeftWidth: 3, borderColor: Brand.amber, paddingLeft: 12, gap: 8 },
  reason: { color: Brand.amber, fontSize: 16, lineHeight: 23, fontWeight: '600' },
  note: { color: Brand.textMuted, fontSize: 14, lineHeight: 20 },
  action: { borderRadius: 12, borderColor: Brand.cyan, borderWidth: 1, justifyContent: 'center', minHeight: 48, padding: 10 },
  override: { color: Brand.cyan, textAlign: 'center', fontSize: 16, fontWeight: '700' },
  cancel: { minHeight: 44, justifyContent: 'center' },
  discard: { color: Brand.red, fontSize: 16, fontWeight: '700', textAlign: 'center' },
});
