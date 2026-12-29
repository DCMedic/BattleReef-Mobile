import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Brand } from '@/constants/theme';
import type { Livestock, Equipment } from '@/domain/models';
import { useAppData } from '@/providers/app-data-provider';
import { Field, PrimaryButton } from './ui';

type Props = { kind: 'livestock'; item: Livestock } | { kind: 'equipment'; item: Equipment };
export function RemoveRecord(props: Props) {
  const { removeRecord, setLivestockStatus, selectedAquarium, inventoryEvents } = useAppData();
  const router = useRouter();
  const [choice, choose] = useState<'removed' | 'deceased' | 'delete' | null>(null);
  const [cause, setCause] = useState(''),
    [qty, setQty] = useState('1');
  const [busy, setBusy] = useState(false),
    [error, setError] = useState('');
  const group = props.kind === 'livestock' ? props.item.quantity : 1;
  const invalid = choice !== 'delete' && (!/^\d+$/.test(qty) || +qty < 1 || +qty > group);
  const history = inventoryEvents.find((e) => e.entityId === props.item.id && e.toStatus === 'deceased');
  async function save() {
    if (!choice || busy || invalid || selectedAquarium?.id !== props.item.aquariumId) return;
    setBusy(true);
    setError('');
    try {
      if (choice === 'delete') await removeRecord(props.kind, props.item.id);
      else if (props.kind === 'livestock')
        await setLivestockStatus(
          props.item,
          choice,
          choice === 'deceased' && cause.trim() ? 'Possible cause of death: ' + cause.trim() : undefined,
          +qty,
        );
      router.replace('/inventory');
    } catch {
      setError('Unable to confirm change. Check inventory before retrying.');
      setBusy(false);
    }
  }
  return (
    <View style={{ gap: 12 }}>
      {props.item.status === 'deceased' && history?.note && (
        <Text style={{ color: Brand.text }}>{history.note}</Text>
      )}
      {!choice ? (
        <>
          {props.kind === 'livestock' && props.item.status !== 'deceased' && (
            <>
              {props.item.status !== 'removed' && (
                <PrimaryButton label="Remove from aquarium" onPress={() => choose('removed')} />
              )}
              <PrimaryButton label="Deceased" onPress={() => choose('deceased')} />
            </>
          )}
          <Pressable
            accessibilityRole="button"
            onPress={() => choose('delete')}
            style={{ minHeight: 48, justifyContent: 'center' }}
          >
            <Text style={{ color: Brand.red, fontWeight: '700' }}>Delete {props.kind} record</Text>
          </Pressable>
        </>
      ) : (
        <>
          <Text style={{ color: Brand.text, fontWeight: '700' }}>
            {props.item.name} · {selectedAquarium?.name}
          </Text>
          {choice === 'delete' ? (
            <Text style={{ color: Brand.text }}>
              Permanently delete this entire record and its history? Linked photos will remain in the aquarium.
              This cannot be undone.
            </Text>
          ) : (
            <>
              <Text style={{ color: Brand.text }}>
                Keep this change in the timeline and update the active count.
              </Text>
              {group > 1 && (
                <Field
                  label={'Quantity affected (1–' + group + ')'}
                  keyboardType="number-pad"
                  value={qty}
                  onChangeText={setQty}
                />
              )}
              {choice === 'deceased' && (
                <Field
                  label="Possible cause of death (optional)"
                  maxLength={400}
                  value={cause}
                  onChangeText={setCause}
                  multiline
                />
              )}
            </>
          )}
          {!!error && (
            <Text accessibilityRole="alert" style={{ color: Brand.red }}>
              {error}
            </Text>
          )}
          <PrimaryButton
            variant={choice === 'delete' ? 'danger' : 'primary'}
            disabled={busy || invalid}
            label={
              choice === 'delete'
                ? 'Permanently delete'
                : choice === 'deceased'
                  ? 'Mark deceased'
                  : 'Confirm removal'
            }
            onPress={() => void save()}
          />
          <PrimaryButton
            disabled={busy}
            variant="secondary"
            label="Cancel"
            onPress={() => {
              choose(null);
              setError('');
              setCause('');
              setQty('1');
            }}
          />
        </>
      )}
    </View>
  );
}
