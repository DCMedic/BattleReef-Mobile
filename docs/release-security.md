# Dependency release checks

Use the exact candidate commit. The release owner must verify both **Dependency audit** and **Mobile quality** on that revision before approving a dependency change or distributing a build. If a branch has moved, repeat the checks. Keep native validation, device acceptance, privacy review, signing, transfer approval and internal distribution restrictions in the existing release checklist.

## Gate and schedule

Run `npm run security:audit` for both lockfiles with Node 24 and npm. Any advisory, missing lockfile, registry failure or incomplete result blocks release. The mobile EAS pre-install hook and the main-only native validation workflow repeat this check. Run `npm ci` and `npm run beta:check` before release, including after a security fix. Run the TV checks in [beta-release.md](beta-release.md) and record the candidate SHA, results and device evidence. CI runs the existing regression suite for pull requests and pushes to main and the Build 4 and Build 5 integration branches. The weekly run audits the default branch each Monday at 12:23 UTC. Run CI manually for an on-demand recheck.

## Triage

Review the Actions summary and logs separately for mobile and TV. The production column comes from npm with development dependencies omitted. The development-only column contains additional findings from the full tree. A shared package is counted under production. The production tree can contain build tools, including Expo CLI. Check the bundled source map and actual import paths before assessing user exposure. Scope does not waive a finding.

Keep GitHub dependency graph and Dependabot alerts enabled in the repository security settings. Track each alert by advisory ID, affected lockfile, installed version, production or development scope, exposure evidence, owner, fix commit and regression run. Check the Security tab and the latest scheduled run before approving a candidate. Do not automatically merge updates, dismiss findings for severity alone, or override review requirements. If no compatible fix exists, hold distribution and investigate upstream remediation.

For the Build 4 baseline, GHSA-4f24-j528-49r3 and GHSA-8vcw-c7rf-mfwq affected node-forge 1.4.6 through the Expo CLI. The mobile lock now selects 1.5.0. TV already selected 1.5.0. Local iOS exports excluded node-forge in both source maps. The signed TestFlight binary was not replaced.
