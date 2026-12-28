import { useContext, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, Text, View } from 'react-native';
import { usePathname, useRouter } from 'expo-router';
import { AppDataContext } from '@/providers/app-data-provider';
import { Brand } from '@/constants/theme';

export function TankMenu() {
  const data = useContext(AppDataContext);
  const [open, expand] = useState(false);
  const [pending, confirm] = useState('');
  const [busy, wait] = useState(false);
  const [error, report] = useState('');
  const path = usePathname(),
    router = useRouter();
  if (!data?.selectedAquarium) return null;
  const { selectedAquarium, aquariums, selectAquarium } = data;
  const draft = path.endsWith('/new') || path === '/targets' || /^\/(livestock|equipment)\//.test(path);
  async function switchTo(id: string) {
    if (busy) return;
    if (draft && pending !== id) {
      confirm(id);
      return;
    }
    wait(true);
    report('');
    try {
      await selectAquarium(id);
      expand(false);
      confirm('');
      if (/^\/(livestock|equipment)\/(?!new)/.test(path)) router.replace('/inventory');
      if (path === '/photo/series' || path === '/photo/compare') router.replace('/photos');
    } catch {
      report('Could not switch aquariums. Please retry.');
    } finally {
      wait(false);
    }
  }
  return (
    <View style={{ gap: 8 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={'Switch aquarium, ' + selectedAquarium.name}
          accessibilityState={{ expanded: open, disabled: busy }}
          style={[s.box, { flex: 1 }]}
          disabled={busy}
          onPress={() => {
            Keyboard.dismiss();
            expand(!open);
            confirm('');
            report('');
          }}
        >
          <Text style={[s.name, { flex: 1 }]}>{selectedAquarium.name}</Text>
          <Text style={s.name}>{open ? '▴' : '▾'}</Text>
        </Pressable>
        {path === '/' && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add aquarium"
            style={s.box}
            onPress={() => router.push('/aquarium/new')}
          >
            <Text style={s.name}>＋</Text>
          </Pressable>
        )}
      </View>
      {open &&
        aquariums.map((a) => (
          <Pressable
            key={a.id}
            accessibilityRole="button"
            disabled={busy}
            accessibilityState={{ selected: a.id === selectedAquarium.id, disabled: busy }}
            style={s.box}
            onPress={() => (a.id === selectedAquarium.id ? expand(false) : void switchTo(a.id))}
          >
            <Text style={[s.name, { color: a.id === selectedAquarium.id ? Brand.cyan : Brand.text }]}>
              {pending === a.id ? 'Discard draft and switch to ' + a.name : a.name}
            </Text>
          </Pressable>
        ))}
      {!!pending && open && (
        <Text style={{ color: Brand.amber }}>
          Tap again to discard unsaved changes, or close the list to keep editing.
        </Text>
      )}
      {!!error && (
        <Text accessibilityRole="alert" style={{ color: Brand.red }}>
          {error}
        </Text>
      )}
    </View>
  );
}
const s = StyleSheet.create({
  box: {
    borderRadius: 12,
    minHeight: 48,
    minWidth: 48,
    padding: 12,
    gap: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Brand.surfaceRaised,
    borderWidth: 1,
    borderColor: Brand.border,
  },
  name: { fontWeight: '700', color: Brand.cyan, flexShrink: 1, fontSize: 16 },
});
