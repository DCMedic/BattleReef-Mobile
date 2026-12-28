import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Field } from '@/components/app/ui';
import { Brand } from '@/constants/theme';
import { chartReadings, listAllHusbandryEvents } from '@/data/repository';
import { chartWindow, envelope, type Sample } from '@/domain/chart-window';
import { getEffectiveTargetRange, type TargetRange } from '@/domain/context';
import { parameterCatalog, type Aquarium, type ParameterKey } from '@/domain/models';
import { stabilityTracker } from '@/domain/stability';
import { useAppData } from '@/providers/app-data-provider';

export function Choices({ label, options, value, select }: {
  label: string; options: string[]; value: string; select: (option: string) => void;
}) {
  return <View style={s.wrap}>{options.map(option => (
    <Pressable key={option} accessibilityRole="button" accessibilityLabel={label + ', ' + option}
      accessibilityState={{ selected: option === value }} onPress={() => select(option)}
      style={[s.choice, option === value && s.chosen]}>
      <Text style={[s.text, option === value && s.accent]}>{option}</Text>
    </Pressable>
  ))}</View>;
}

type Marker = { at: number; title: string };
const keys = Object.keys(parameterCatalog) as ParameterKey[];
const names = [...keys.map(key => parameterCatalog[key].label), 'Stability'];
const dateTime = (at: number) => new Date(at).toLocaleString();

export function TimelineCharts({ aquarium, insights }: { aquarium: Aquarium; insights: boolean }) {
  const { readings, targetOverrides, tasks, husbandryEvents } = useAppData();
  const [name, setName] = useState<string>(parameterCatalog[readings[0]?.parameter ?? 'temperature'].label);
  const [range, setRange] = useState('30 days');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [choosing, setChoosing] = useState(false);
  const [kind, setKind] = useState('Line');

  const metric = keys.find(k => parameterCatalog[k].label === name) ?? 'stability';
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);
  const period = chartWindow(range, from, to, now);
  const target = metric === 'stability' ? null : getEffectiveTargetRange(aquarium.id, aquarium.type, metric, targetOverrides);
  const db = useSQLiteContext();
  const start = period?.start;
  const end = range === 'Custom' ? period?.end : undefined;
  const query = JSON.stringify([aquarium.id, metric, start, end, readings[0]?.id, tasks.map(t => t.completedAt), husbandryEvents[0]?.id]);
  const [result, setResult] = useState<{ query: string; points: Sample[]; events: Marker[]; failed?: boolean }>();

  useEffect(() => {
    if (start === undefined) return;
    let active = true;
    async function read(left: number, right: number) {
      const [rows, care] = await Promise.all([
        chartReadings(db, aquarium.id, metric, left, right),
        listAllHusbandryEvents(db, aquarium.id),
      ]);
      const points: Sample[] = [];
      const history = stabilityTracker(aquarium,targetOverrides);
      for (const row of rows) {
        const at = Date.parse(row.recordedAt);
        if (metric !== 'stability') {
          points.push({ at, value: row.value, note: row.note });
        } else {
          history.add(row);
          if (at < left) continue;
          const score = history.read(at);
          if (score.score !== null) points.push({ at, value: score.score, note: score.explanation });
        }
      }
      const events = [
        ...tasks.filter(t => t.aquariumId === aquarium.id && t.completedAt).map(t => ({ at: Date.parse(t.completedAt!), title: t.title })),
        ...care.filter(e => e.kind === 'water_change').map(e => ({ at: Date.parse(e.occurredAt), title: 'Water change' })),
      ].filter(e => e.at >= left && e.at < right).sort((a,b) => a.at - b.at);
      if (active) setResult({ query, points, events });
    }
    void read(start, end ?? Date.now() + 1).catch(() => {
      if (active) setResult({ query, points: [], events: [], failed: true });
    });
    return () => { active = false; };
  }, [db, aquarium, query, start, end, targetOverrides, tasks, metric]);

  return <>
    <Pressable accessibilityRole="button" accessibilityLabel={'Choose parameter, ' + name}
      accessibilityState={{expanded:choosing}} onPress={() => setChoosing(!choosing)}
      style={[s.choice,{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',gap:8}]}>
      <Text style={s.text}>Parameter</Text>
      <Text style={s.accent}>{name} {choosing ? '▴' : '▾'}</Text>
    </Pressable>
    {choosing && <Choices label="Parameter" options={names} value={name}
      select={option => { setName(option); setChoosing(false); }} />}
    <Choices label="Period" options={['7 days','30 days','90 days','All','Custom']} value={range} select={setRange} />
    {range === 'Custom' && <>
      <Field label="From" placeholder="YYYY-MM-DD" value={from} onChangeText={setFrom} maxLength={10} />
      <Field label="Through" placeholder="YYYY-MM-DD" value={to} onChangeText={setTo} maxLength={10} />
    </>}
    {metric === 'stability' && <Text style={s.text}>Recalculated from readings using current targets. Requires 3 sampling days for at least 2 targeted parameters in 30 days.</Text>}
    {!period ? <Text style={s.text}>Enter valid dates in YYYY-MM-DD order, earliest first.</Text> :
      result?.query !== query ? <Text style={s.text}>Loading readings…</Text> :
      result.failed ? <Text accessibilityRole="alert" style={s.text}>History unavailable. Reopen Charts to try again.</Text> :
      !result.points.length ? <Text style={s.text}>No {name} data in this period. Try All or choose another parameter.</Text> :
      <>
        {!insights && result.points.length>1 && <Choices label="Chart" options={['Line','Bar']} value={kind} select={setKind} />}
        <Series decimals={metric === 'stability' ? 0 : parameterCatalog[metric].decimals} key={query} name={name} unit={metric === 'stability' ? 'points' : parameterCatalog[metric].unit}
          points={result.points} events={result.events} target={target} kind={kind} insights={insights} />
      </>}
  </>;
}

function Series({ decimals, name, unit, points, events, target, kind, insights }: {
  decimals: number; name: string; unit: string; points: Sample[]; events: Marker[]; target: TargetRange | null; kind: string; insights: boolean;
}) {
  const [cursor, setCursor] = useState(points.length - 1);
  const [width, setWidth] = useState(0);
  const [page, setPage] = useState(0);
  const [showEvents, setShowEvents] = useState(false);
  const last = points[points.length - 1];
  const current = points[cursor] ?? last;
  const first = points[0];
  const min = points.reduce((v,p) => Math.min(v,p.value), first.value);
  const max = points.reduce((v,p) => Math.max(v,p.value), first.value);
  const average = points.reduce((v,p) => v + p.value, 0) / points.length;
  const [scale, setScale] = useState('From zero');
  const focused = kind === 'Bar' && scale === 'Focused';
  const low = Math.min(min, target?.min ?? min, kind === 'Bar' && !focused ? 0 : min);
  const upper = Math.max(max, target?.max ?? max);
  const high = kind === 'Bar' && upper === low ? low + 1 : upper;
  const left = Math.min(first.at, events[0]?.at ?? first.at);
  const right = Math.max(last.at, events[events.length-1]?.at ?? last.at);
  const span = Math.max(1,right-left);
  const x = (at: number) => right === left ? width/2 : 10 + (width-20)*(at-left)/span;
  const y = (v: number) => high === low ? 95 : 178 - 164*(v-low)/(high-low);
  const indexes = envelope(points, left, span);
  const status = (v: number) => !target ? '' : v < target.min ? 'Below target' : v > target.max ? 'Above target' : 'In range';
  const summary = points.length === 1 ? '1 sample · ' + first.value + ' ' + unit : points.length + ' samples · Low ' + min + ' · Mean ' + average.toFixed(decimals) + ' · High ' + max + ' ' + unit;
  return <View style={s.card}>
    <Text accessibilityRole="header" style={s.title}>{name}</Text>
    {points.length>1&&<Text style={s.text}>{summary}</Text>}
    {target && <Text style={s.text}>Current target · {target.min}–{target.max} {unit}</Text>}
    {points.length===1 ? <View style={{gap:8}}>
      <Text style={[s.title,{color:Brand.cyan}]}>{first.value} {unit} · {status(first.value)||'Snapshot'}</Text>
      <Text style={s.text}>{new Date(first.at).toLocaleString()}</Text>
      <Text style={s.text}>One sample. No change to compare.</Text>
    </View> : insights ? <>
      <Text style={s.title}>{last.value} {unit} · Latest</Text>
      <Text style={s.text}>{points.length < 2 ? 'One sample. No change to compare.' :
        'First to latest change ' + Number((last.value-first.value).toFixed(4)) + ' ' + unit}</Text>
      {target && <Text style={s.text}>{points.filter(p => status(p.value) === 'In range').length} of {points.length} within current target</Text>}
    </> : <>
      {kind === 'Bar' && <>
        <Choices label="Bar scale" options={['From zero', 'Focused']} value={scale} select={setScale} />
        <Text style={s.text}>{focused ? 'Focused scale' : 'Full scale'} · {low}–{high} {unit}</Text>
      </>}
      <Pressable accessible={false} onLayout={e => setWidth(e.nativeEvent.layout.width)}
        onPress={e => {
          const tap = e.nativeEvent.locationX, height = e.nativeEvent.locationY;
          const distance = (p: Sample) => Math.hypot(x(p.at)-tap, kind === 'Bar' ? 0 : y(p.value)-height);
          setCursor(points.reduce((best,p,i) => distance(p) < distance(points[best]) ? i : best, 0));
        }} style={s.plot}>
        {width > 20 && <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          {target && <View style={{ position:'absolute', left:0, right:0, top:y(target.max), height:Math.max(2,y(target.min)-y(target.max)), backgroundColor:'#0C3C3A' }} />}
          {[14,96,178].map(top => <View key={top} style={{ position:'absolute',top,left:0,right:0,height:1,backgroundColor:Brand.border }} />)}
          {Array.from(new Set(events.map(e => Math.round(x(e.at))))).map(pos => <View key={pos} style={{position:'absolute',left:pos,top:6,bottom:6,width:2,backgroundColor:Brand.amber,opacity:0.65}} />)}
          {indexes.map((i,j) => {
            const point = points[i];
            const prev = points[indexes[j-1]];
            const px = x(point.at), py = y(point.value);
            const dx = prev ? px-x(prev.at) : 0, dy = prev ? py-y(prev.value) : 0;
            const len = Math.hypot(dx,dy);
            return <View key={i} style={{ position:'absolute',left:px,top:py }}>
              {kind === 'Bar' ? <View style={{left:-3,width:6,height:Math.max(2,178-py),backgroundColor:Brand.cyan}} /> :
                <>
                  {prev && point.at-prev.at <= 7*86400000 && <View style={{position:'absolute',left:-(dx+len)/2,top:-dy/2-1,width:len,height:2,backgroundColor:Brand.cyan,transform:[{rotate:Math.atan2(dy,dx)+'rad'}]}} />}
                  <View style={{left:-3,top:-3,width:6,height:6,borderRadius:3,backgroundColor:Brand.cyan}} />
                </>}
            </View>;
          })}
          <View style={{position:'absolute',left:x(current.at)-7,top:y(current.value)-7,width:14,height:14,borderRadius:7,backgroundColor:Brand.navy,borderWidth:3,borderColor:Brand.text}} />
        </View>}
      </Pressable>
      {left !== right && <View style={s.wrap}><Text style={s.text}>{dateTime(left)}</Text><Text style={s.text}>{dateTime(right)}</Text></View>}
      <Text style={s.text}>Scale {low}–{high} {unit}.{points.length > 1 ? ' Tap a point or step through samples.' : ''}{target ? ' Green band indicates target.' : ''}{events.length ? ' Gold lines mark care events.' : ''}</Text>
      <Text accessibilityLiveRegion="polite" style={s.title}>{current.value} {unit} {status(current.value)}</Text>
      <Text style={s.text}>{dateTime(current.at)} {current.note}</Text>
      <View style={s.wrap}>{[-1,1].map(step => {
        const disabled = cursor+step < 0 || cursor+step >= points.length;
        return <Pressable key={step} accessibilityRole="button" disabled={disabled} accessibilityState={{disabled}}
          style={[s.choice,disabled && {opacity:0.5}]} onPress={() => setCursor(cursor+step)}>
          <Text style={s.text}>{step < 0 ? 'Previous' : 'Next'}</Text></Pressable>;
      })}</View>
    </>}
    {events.length > 0 && <Pressable style={s.choice} accessibilityRole="button" accessibilityState={{expanded:showEvents}} onPress={() => setShowEvents(!showEvents)}>
      <Text style={s.text}>Care events ({events.length})</Text></Pressable>}
    {showEvents && events.map((e,i) => <Text key={i} style={s.text}>{dateTime(e.at)} · {e.title}</Text>)}
    <Text accessibilityRole="header" style={s.title}>Samples</Text>
    {points.slice(Math.max(0,points.length-page-10),points.length-page).reverse().map((p,i) =>
      <Text key={i} style={s.text}>{dateTime(p.at)} · {p.value} {unit} {status(p.value)}</Text>)}
    <View style={s.wrap}>
      {page > 0 && <Pressable accessibilityRole="button" style={s.choice} onPress={() => setPage(page-10)}><Text style={s.text}>Newer</Text></Pressable>}
      {page+10 < points.length && <Pressable accessibilityRole="button" style={s.choice} onPress={() => setPage(page+10)}><Text style={s.text}>Older</Text></Pressable>}
    </View>
  </View>;
}

const s = StyleSheet.create({
  wrap: {flexDirection:'row',flexWrap:'wrap',gap:8,justifyContent:'space-between'},
  choice: {flexGrow:1,minHeight:44,maxWidth:'100%',padding:10,alignItems:'center',justifyContent:'center',borderRadius:12,borderWidth:1,borderColor:Brand.border,backgroundColor:Brand.background},
  chosen: {borderColor:Brand.cyan,backgroundColor:Brand.cyanSoft},
  accent: {flexShrink:1,color:Brand.cyan,fontWeight:'800'},
  text: {fontSize:14,color:Brand.textMuted,flexShrink:1},
  title: {fontSize:18,fontWeight:'800',color:Brand.text},
  card: {padding:16,gap:12,backgroundColor:Brand.surface,borderRadius:18,borderWidth:1,borderColor:Brand.border},
  plot: {height:192,backgroundColor:Brand.background,borderRadius:10,overflow:'hidden'},
});
