const { test } = require('node:test');
const assert = require('node:assert/strict');
const { classify, validate } = require('../scripts/release-audit.cjs');
const { scripts } = require('../package.json');
const clean = { auditReportVersion: 2, metadata: { dependencies: { total: 5 }, vulnerabilities: { total: 0 } }, vulnerabilities: {} };

test('an audit must be complete and successful to clear the release gate', () => {
  assert.deepEqual(validate(clean, 0), {});
  for (const report of [{}, { ...clean, error: {} }, { ...clean, vulnerabilities: { a: {} } }]) {
    assert.throws(() => validate(report, 0));
  }
  assert.throws(() => validate(clean, 1));
  assert.throws(() => validate(clean, null));
});

test('low severity and development findings remain visible, shared dependencies count once', () => {
  const all = { cli: { severity: 'low' }, shared: { severity: 'low' } };
  const report = { ...clean, metadata: { ...clean.metadata, vulnerabilities: { total: 2 } }, vulnerabilities: all };
  assert.deepEqual(classify(validate(report, 1), { shared: all.shared }),
    { production: ['shared'], developmentOnly: ['cli'] });
  assert.deepEqual(classify({}, { runtime: {} }).production, ['runtime']);
});

test('beta checks and EAS builds use the dependency gate', () => {
  assert.equal(scripts['eas-build-pre-install'], 'npm run security:audit');
  assert.match(scripts['beta:check'], /^npm run security:audit && npm test &&/);
});
