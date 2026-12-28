import { useRef, useState } from 'react';
import {
  Platform,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { Brand } from '@/constants/theme';

const two = (n: number) => String(n).padStart(2, '0');
const dateText = (d: Date) => [d.getFullYear(), two(d.getMonth() + 1), two(d.getDate())].join('-');
const timeText = (d: Date) => two(d.getHours()) + ':' + two(d.getMinutes());

function Button({ label, press }: { label: string; press: () => void }) {
  return (
    <Pressable accessibilityRole="button" style={s.button} onPress={press}>
      <Text style={s.action}>{label}</Text>
    </Pressable>
  );
}

function Calendar({ value, choose }: { value: string; choose: (v: string) => void }) {
  const initial = new Date(value + 'T12:00');
  const [cursor, move] = useState(isNaN(+initial) ? new Date() : initial);
  const y = cursor.getFullYear(),
    m = cursor.getMonth();
  const start = new Date(y, m, 1).getDay(),
    days = new Date(y, m + 1, 0).getDate();
  const { fontScale } = useWindowDimensions();
  const [width, setWidth] = useState(0);
  const row = width >= 7 * 44 * fontScale;
  return (
    <View style={s.panel} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      <Text accessibilityRole="header" style={s.label}>
        {cursor.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
      </Text>
      <View style={s.row}>
        <Button label="Previous" press={() => move(new Date(y, m - 1, 1))} />
        <Button label="Today" press={() => choose(dateText(new Date()))} />
        <Button label="Next" press={() => move(new Date(y, m + 1, 1))} />
      </View>
      <View style={s.grid}>
        {row &&
          ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
            <Text key={day} style={[s.day, s.action]}>
              {day}
            </Text>
          ))}
        {row && Array.from({ length: start }, (_, i) => <View key={'blank' + i} style={s.day} />)}
        {Array.from({ length: days }, (_, i) => {
          const d = new Date(y, m, i + 1),
            iso = dateText(d),
            active = iso === value;
          return (
            <Pressable
              key={iso}
              accessibilityRole="button"
              accessibilityLabel={d.toDateString()}
              accessibilityState={{ selected: active }}
              onPress={() => choose(iso)}
              style={[
                s.cell,
                row
                  ? s.day
                  : { width: Math.max(44, Math.floor(width / Math.max(1, Math.floor(width / (48 * fontScale))))) },
                active && s.active,
              ]}
            >
              <Text style={{ color: active ? Brand.navy : Brand.text, fontWeight: '600' }}>{i + 1}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function Wheel({
  label,
  max,
  value,
  set,
}: {
  label: string;
  max: number;
  value: number;
  set: (n: number) => void;
}) {
  const height = Math.ceil(48 * useWindowDimensions().fontScale);
  const ref = useRef<React.ComponentRef<typeof ScrollView>>(null);
  return (
    <View style={{ flex: 1, gap: 4 }}>
      <Text style={s.label}>{label}</Text>
      <ScrollView
        ref={ref}
        nestedScrollEnabled
        snapToInterval={height}
        decelerationRate="fast"
        style={{ height: height * 3 }}
        contentContainerStyle={{ paddingVertical: height }}
        onContentSizeChange={() => ref.current?.scrollTo({ y: value * height, animated: false })}
        scrollEventThrottle={32}
        onScroll={
          Platform.OS === 'web'
            ? (e) => set(Math.min(max - 1, Math.max(0, Math.round(e.nativeEvent.contentOffset.y / height))))
            : undefined
        }
        onMomentumScrollEnd={(e) =>
          set(Math.min(max - 1, Math.max(0, Math.round(e.nativeEvent.contentOffset.y / height))))
        }
        onScrollEndDrag={(e) => {
          if (!e.nativeEvent.velocity?.y)
            set(Math.min(max - 1, Math.max(0, Math.round(e.nativeEvent.contentOffset.y / height))));
        }}
      >
        {Array.from({ length: max }, (_, i) => (
          <Pressable
            key={i}
            accessibilityRole="button"
            accessibilityLabel={label + ' ' + two(i)}
            accessibilityState={{ selected: i === value }}
            style={[s.cell, { height }, i === value && s.active]}
            onPress={() => {
              set(i);
              ref.current?.scrollTo({ y: i * height, animated: false });
            }}
          >
            <Text style={{ color: i === value ? Brand.navy : Brand.text, fontWeight: '700', fontSize: 18 }}>
              {two(i)}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

export function Picker({
  label,
  value,
  change,
  time = false,
}: {
  label: string;
  value: string;
  change: (v: string) => void;
  time?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('12:00');
  return (
    <View style={{ gap: 8 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label + (time ? ' clock' : ' calendar')}
        accessibilityState={{ expanded: open }}
        style={s.button}
        onPress={() => {
          Keyboard.dismiss();
          setDraft(/^([01]\d|2[0-3]):[0-5]\d$/.test(value) ? value : timeText(new Date()));
          setOpen(!open);
        }}
      >
        <Text style={s.action}>{open ? 'Cancel' : time ? 'Choose time ▾' : 'Choose date ▾'}</Text>
      </Pressable>
      {open &&
        (time ? (
          <View style={s.panel}>
            <View style={s.row}>
              <Wheel
                key="h"
                label="Hour"
                max={24}
                value={+draft.slice(0, 2)}
                set={(h) => setDraft((t) => two(h) + t.slice(2))}
              />
              <Wheel
                key="m"
                label="Minute"
                max={60}
                value={+draft.slice(3)}
                set={(m) => setDraft((t) => t.slice(0, 3) + two(m))}
              />
            </View>
            <Button
              label={'Use ' + draft}
              press={() => {
                change(draft);
                setOpen(false);
              }}
            />
          </View>
        ) : (
          <Calendar
            value={value}
            choose={(v) => {
              change(v);
              setOpen(false);
            }}
          />
        ))}
    </View>
  );
}

export function useTimestamp(label: string) {
  const [date, setDate] = useState(''),
    [time, setTime] = useState('');
  const value = new Date(date + 'T' + time + ':00');
  const [clock, tick] = useState(() => Date.now());
  const valid =
    (!date && !time) ||
    (!isNaN(+value) && dateText(value) === date && timeText(value) === time && +value <= clock);
  const [open, show] = useState(false);
  return {
    valid,
    iso: valid && date ? value.toISOString() : undefined,
    control: (
      <View style={{ gap: 8 }}>
        <Button
          label={label + ' · ' + (open ? 'Use current time' : 'Now ▾')}
          press={() => {
            const now = new Date();
            tick(+now);
            setDate(open ? '' : dateText(now));
            setTime(open ? '' : timeText(now));
            show(!open);
          }}
        />
        {open && (
          <>
            <Text style={s.label}>{label} date · YYYY-MM-DD</Text>
            <TextInput
              accessibilityLabel={label + ' date'}
              style={s.input}
              value={date}
              onChangeText={setDate}
              maxLength={10}
            />
            <Picker label={label} value={date} change={setDate} />
            <Text style={s.label}>Local time · HH:MM</Text>
            <TextInput
              accessibilityLabel={label + ' time'}
              style={s.input}
              value={time}
              onChangeText={(v) => {
                tick(Date.now());
                setTime(v);
              }}
              maxLength={5}
            />
            <Picker
              time
              label={label}
              value={time}
              change={(v) => {
                tick(Date.now());
                setTime(v);
              }}
            />
            {!valid && (
              <Text accessibilityRole="alert" style={{ color: Brand.amber }}>
                Enter a valid local date and time no later than now.
              </Text>
            )}
          </>
        )}
      </View>
    ),
  };
}
const s = StyleSheet.create({
  input: {
    minHeight: 48,
    color: Brand.text,
    backgroundColor: Brand.surfaceRaised,
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
  },
  button: {
    minHeight: 44,
    padding: 8,
    backgroundColor: Brand.cyanSoft,
    borderRadius: 12,
    justifyContent: 'center',
  },
  action: { color: Brand.cyan, fontWeight: '700', textAlign: 'center' },
  label: { color: Brand.text, fontWeight: '700', textAlign: 'center' },
  panel: { gap: 8, paddingVertical: 8 },
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'space-between' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  day: { width: '14.28%' },
  cell: { minHeight: 44, minWidth: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 12 },
  active: { backgroundColor: Brand.cyan },
});
