const { spawnSync } = require('node:child_process');
const { appendFileSync, readFileSync } = require('node:fs');
const path = require('node:path');

function audit(directory, production) {
  const lock = JSON.parse(readFileSync(path.join(directory, 'package-lock.json'), 'utf8'));
  if (!lock.packages?.[''] || Object.keys(lock.packages).length < 2) throw Error('Missing dependency graph');
  const args = ['audit', '--package-lock-only', '--json', '--audit-level=info',
    '--include=optional', '--include=peer', production ? '--omit=dev' : '--include=dev'];
  const result = spawnSync(process.execPath, [process.env.npm_execpath, '--prefix', directory, ...args], {
    cwd: directory, encoding: 'utf8', timeout: 120000, maxBuffer: 16 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  const report = JSON.parse(result.stdout);
  return validate(report, result.status);
}

function validate(report, status) {
  const total = report?.metadata?.vulnerabilities?.total;
  if (report?.error || report?.auditReportVersion !== 2 || !(report.metadata?.dependencies?.total > 0)
    || !Number.isSafeInteger(total) || total < 0 || !report.vulnerabilities
    || Object.keys(report.vulnerabilities).length !== total || status !== (total ? 1 : 0)) {
    throw Error('Incomplete npm audit or registry failure');
  }
  return report.vulnerabilities;
}

function classify(all, prod) {
  return {
    production: Object.keys(prod).sort(),
    developmentOnly: Object.keys(all).filter(name => !Object.hasOwn(prod, name)).sort(),
  };
}

if (require.main === module) {
  const summary = ['## Dependency audit', '', '| Target | Production tree | Development only |',
    '| --- | --- | --- |'];
  for (const [label, dir] of [['Mobile', '.'], ['TV', 'tv']]) {
    try {
      const root = path.resolve(__dirname, '..', dir);
      const all = audit(root, false);
      const prod = audit(root, true);
      const groups = classify(all, prod);
      const cells = [groups.production, groups.developmentOnly].map(names =>
        names.map(name => name.replace(/[^a-zA-Z0-9@/._-]/g, '?')).join(', ') || '0');
      summary.push('| ' + label + ' | ' + cells.join(' | ') + ' |');
      for (const [scope, names] of Object.entries(groups)) {
        for (const name of names) {
          const finding = scope === 'production' ? prod[name] : all[name];
          console.error(label, scope, name, finding.severity, finding.range,
            finding.via.map(v => typeof v === 'string' ? v : v.url).join(', '));
          process.exitCode = 1;
        }
      }
    } catch (error) {
      console.error(label, error.message);
      summary.push('| ' + label + ' | Incomplete | Incomplete |');
      process.exitCode = 1;
    }
  }
  const output = summary.join('\n') + '\n';
  console.log(output);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, output);
}
module.exports = { validate, classify };
