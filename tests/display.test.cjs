const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createDisplaySnapshot, readDisplaySnapshot } = require('../src/domain/display-snapshot.ts');
const row = {
  aquariumId: 'private',
  parameter: 'ph',
  value: 8.2,
  note: 'private note',
  recordedAt: '2026-12-24T08:00:00.000Z',
};
test('display snapshot contains only the latest selected aquarium measurements', () => {
  const outgoing = createDisplaySnapshot('private', 2, [
    row,
    { ...row, value: 7, recordedAt: '2025-12-24T08:00:00.000Z' },
    { ...row, aquariumId: 'second', value: 8.4 },
  ]);
  const received = readDisplaySnapshot(JSON.stringify(outgoing), 1);
  assert.deepEqual(received, {
    version: 1,
    sequence: 2,
    samples: [{ parameter: 'ph', value: 8.2, recordedAt: row.recordedAt }],
  });
});
test('display rejects repeats, duplicate or invalid parameters, unexpected fields and oversized input', () => {
  const msg = createDisplaySnapshot('private', 3, [row]);
  const sample = msg.samples[0];
  assert.throws(() => readDisplaySnapshot(JSON.stringify(msg), 3), /Stale/);
  assert.throws(() => readDisplaySnapshot(' '.repeat(4097), 0), /Oversized/);
  for (const samples of [
    [sample, sample],
    [row],
    [{ ...sample, value: 25 }],
    [{ ...sample, parameter: 'unknown' }],
    [{ ...sample, recordedAt: 'yesterday' }],
  ]) {
    assert.throws(() => readDisplaySnapshot(JSON.stringify({ ...msg, samples }), 0));
  }
});
