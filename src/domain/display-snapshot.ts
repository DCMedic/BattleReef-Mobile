// Data minimization for future paired displays. No network, pairing or persistence here.
// The caller must authenticate the sender, authorize the tank and bind the session
// before processing any input. Sequence numbers alone do not authenticate data.
import { parameterCatalog, type ParameterKey, type ParameterReading } from './models';
import { validateReading } from './validation';

type Sample = Pick<ParameterReading, 'parameter' | 'value' | 'recordedAt'>;
type Snapshot = { version: 1; sequence: number; samples: Sample[] };

function sampleOf(input: unknown): Sample {
  if (!input || typeof input !== 'object') throw Error('Invalid display reading.');
  const { parameter, value, recordedAt } = input as Sample;
  if (
    typeof parameter !== 'string' ||
    !Object.hasOwn(parameterCatalog, parameter) ||
    typeof recordedAt !== 'string' ||
    recordedAt.length !== 24 ||
    !validateReading({ parameter, value, recordedAt, note: null }).valid ||
    new Date(recordedAt).toISOString() !== recordedAt
  ) {
    throw Error('Invalid display reading.');
  }
  return { parameter, value, recordedAt };
}

function checkSequence(n: number) {
  if (!Number.isSafeInteger(n) || n < 1) throw Error('Invalid display sequence.');
}

export function createDisplaySnapshot(tank: string, sequence: number, rows: ParameterReading[]): Snapshot {
  checkSequence(sequence);
  if (!tank) throw Error('Select an aquarium.');
  const latest = new Map<ParameterKey, Sample>();
  for (const row of rows) {
    if (row.aquariumId !== tank) continue;
    const sample = sampleOf(row);
    const previous = latest.get(sample.parameter);
    if (!previous || sample.recordedAt > previous.recordedAt) latest.set(sample.parameter, sample);
  }
  return { version: 1, sequence, samples: [...latest.values()] };
}

export function readDisplaySnapshot(raw: string, previousSequence: number): Snapshot {
  if (raw.length > 4096) throw Error('Oversized display update.');
  const input = JSON.parse(raw);
  if (
    input?.version !== 1 ||
    !Array.isArray(input.samples) ||
    input.samples.length > Object.keys(parameterCatalog).length ||
    Object.keys(input).length !== 3
  )
    throw Error('Unsupported display update.');
  checkSequence(input.sequence);
  if (!Number.isSafeInteger(previousSequence) || previousSequence < 0 || input.sequence <= previousSequence) {
    throw Error('Stale display update.');
  }
  const samples = input.samples.map((row: unknown) => {
    const sample = sampleOf(row);
    if (Object.keys(row as Sample).length !== 3) throw Error('Unexpected display fields.');
    return sample;
  }) as Sample[];
  if (new Set(samples.map((s) => s.parameter)).size !== samples.length) throw Error('Duplicate parameter.');
  return { version: 1, sequence: input.sequence, samples };
}
