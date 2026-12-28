import { getApplicableParameters, getEffectiveTargetRange, getRangeStatusForTarget } from '@/domain/context';
import type { Aquarium, ParameterKey, ParameterReading, TargetOverride } from '@/domain/models';

// Keep the last reading on each of the three most recent local sampling days.
// Chart rows arrive oldest first. Storage is bounded by parameter count.
export function stabilityTracker(aquarium: Aquarium, overrides: TargetOverride[]) {
  const keys = getApplicableParameters(aquarium.type);
  const samples = new Map<ParameterKey, ParameterReading[]>();
  function add(row: ParameterReading) {
    if (row.aquariumId !== aquarium.id || !Number.isFinite(Date.parse(row.recordedAt))) return;
    const list = samples.get(row.parameter) ?? [];
    if (list.length && new Date(list[0].recordedAt).toDateString() === new Date(row.recordedAt).toDateString())
      list.shift();
    list.unshift(row);
    samples.set(row.parameter, list.slice(0, 3));
  }
  function read(at: number) {
    let evaluated = 0,
      inRange = 0,
      measured = 0;
    const history: number[] = [];
    for (const key of keys) {
      const rows = (samples.get(key) ?? []).filter((r) => at - Date.parse(r.recordedAt) <= 30 * 86400000);
      if (!rows.length) continue;
      measured++;
      const target = getEffectiveTargetRange(aquarium.id, aquarium.type, key, overrides);
      if (!target) continue;
      evaluated++;
      if (getRangeStatusForTarget(rows[0], target) === 'in_range') inRange++;
      if (rows.length < 3 || target.max <= target.min) continue;
      const values = rows.map((r) => r.value);
      const spread = (Math.max(...values) - Math.min(...values)) / (target.max - target.min);
      const fraction = rows.filter((r) => getRangeStatusForTarget(r, target) === 'in_range').length / 3;
      history.push(fraction * Math.max(0, 1 - spread));
    }
    const score =
      history.length < 2 ? null : Math.round((100 * history.reduce((a, b) => a + b, 0)) / history.length);
    const missing = keys.length - measured;
    return {
      score,
      measured,
      total: keys.length,
      coverage: Math.round((measured * 100) / keys.length),
      evaluated,
      inRange,
      outOfRange: evaluated - inRange,
      missing,
      qualified: history.length,
      confidence:
        score === null
          ? 'Insufficient history'
          : history.length < keys.length
            ? 'Limited coverage'
            : 'Full coverage',
      explanation:
        score === null
          ? 'Needs 3 sampling days for at least 2 parameters in 30 days.'
          : 'Based on the last 3 daily values for ' +
            history.length +
            ' parameters. Wider swings and missed targets lower the score.',
    };
  }
  return { add, read };
}
export function calculateStabilityScore(
  aquarium: Aquarium,
  readings: ParameterReading[],
  overrides: TargetOverride[],
  now = Date.now(),
) {
  const tracker = stabilityTracker(aquarium, overrides);
  for (const row of [...readings].sort((a, b) => Date.parse(a.recordedAt) - Date.parse(b.recordedAt))) {
    if (Date.parse(row.recordedAt) <= now) tracker.add(row);
  }
  return tracker.read(now);
}
export type StabilityScore = ReturnType<typeof calculateStabilityScore>;
