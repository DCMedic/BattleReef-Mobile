const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chartWindow, envelope } = require('../src/domain/chart-window.ts');

test('custom range includes the final local day and rejects invalid dates', () => {
  const range = chartWindow('Custom','2026-03-08','2026-03-08');
  assert.equal(range.start, new Date(2026,2,8).getTime());
  assert.equal(range.end, new Date(2026,2,9).getTime());
  assert.equal(chartWindow('Custom','2026-02-29','2026-03-10'),null);
  assert.equal(chartWindow('Custom','2026-03-09','2026-03-08'),null);
  assert.equal(chartWindow('7 days','','',new Date(2026,2,9)).start,new Date(2026,2,3).getTime());
});

test('dense plots retain low, high and end samples in chronological order', () => {
  const data = Array.from({length:1000},(_,at)=>({at,value:at===501?99:at===502?-20:5}));
  const ids = envelope(data,0,999);
  assert.ok(ids.includes(501) && ids.includes(502));
  assert.equal(ids[0],0);
  assert.equal(ids.at(-1),999);
  assert.deepEqual(ids,[...ids].sort((a,b)=>a-b));
});
