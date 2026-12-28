export function dayStart(day: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return NaN;
  const date = new Date(day + 'T00:00:00');
  return date.getDate() === Number(day.slice(-2)) ? date.getTime() : NaN;
}

export function chartWindow(range: string, from: string, to: string, now = new Date()) {
  if (range === 'Custom') {
    const start = dayStart(from);
    const end = new Date(dayStart(to));
    if (!(start <= end.getTime())) return null;
    return { start, end: end.setDate(end.getDate() + 1) };
  }
  const first = new Date(now);
  first.setHours(0, 0, 0, 0);
  return { start: range === 'All' ? -62135596800000 : first.setDate(first.getDate() - parseInt(range, 10) + 1), end: now.getTime() + 1 };
}

export type Sample = { at: number; value: number; note?: string | null };

// Keep extremes when many readings map to the same display column.
export function envelope(points: Sample[], left: number, span: number) {
  const buckets = new Map<number, [number, number]>();
  points.forEach((p, i) => {
    const bin = Math.floor(120 * (p.at - left) / span);
    const [lo, hi] = buckets.get(bin) ?? [i, i];
    buckets.set(bin, [p.value < points[lo].value ? i : lo, p.value >= points[hi].value ? i : hi]);
  });
  return [...new Set([0, ...Array.from(buckets.values()).flat(), points.length - 1])].sort((a,b) => a-b);
}
