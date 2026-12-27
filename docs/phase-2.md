# BattleReef Mobile 0.9.1 • Internal validation

## Which package to use

| Package | Intended use | Limit |
| --- | --- | --- |
| Android Lab | ARM64 phone or tablet, disposable data | Different app ID and one-time signing key |
| Android TV Lab | ARM64 TV, synthetic readings | No phone sync or controller access |
| Apple simulator | Xcode simulator on Apple silicon | Cannot be installed on an iPhone, iPad or physical Apple TV |
| EAS preview | Registered test hardware, once linked and signed | Confirm profiles and authorized devices first |
| EAS internalStore | Store-compatible binaries for later controlled tests | Building does not submit or distribute |

The Android Lab ID ends in .lab. It cannot upgrade a production install. A
subsequent Lab build with another key requires a fresh Lab installation.
Export test data first. Never remove an existing live aquarium app to make
a Lab install work. Do not put personal data or live aquarium records into TV.

## Test sequence

Record the commit, package digest, OS, model, orientation, steps, actual result
and whether the issue survives restart. Use synthetic records and redact logs.

1. Create two tanks. Log different pH readings, then rotate and switch tanks.
   Reopen offline. Check the latest reading and task list for each tank.
2. Deny camera access and cancel the photo picker. Check that neither creates
   an empty record. Grant access, capture a photo, import one, restart and
   check both files. Use an expendable device for low-storage testing.
3. Deny notifications and create a task. Confirm persistence. Enable permission,
   set a future reminder, background the app, and verify delivery once. Complete
   a recurring task twice and verify a single successor.
4. Export the full backup to private storage, restore into a separate tank and
   compare readings, photo contents and tasks. Do not assume old notification
   identifiers transfer. Use a same-ID, same-signature test build for an actual
   upgrade from 0.9.0. Preserve a separate backup before that upgrade.
5. Inspect compact and split-screen layouts at enlarged text sizes. Complete
   the flow with VoiceOver or TalkBack. On TV, travel through every tile
   using only the remote. Use the on-screen keypad on Apple TV. Save a decimal pH, test invalid input, Back and wake.
6. Stop testing on unexpected writes, crashes, data loss or cross-tank data.
   Preserve the original export. Do not downgrade an upgraded database.

## Distribution prerequisites

Use the linked mobile project `@battlereef-ltd/battlereef-application`.
Follow the [internal release sequence](beta-release.md#internal-release-sequence).
Confirm project ownership, available build numbers, registered devices, Apple
team and Android signing continuity before starting a device build. Never put
service keys, passwords or signing material in the repository. Verify the
release profile and privacy report before adding an internal tester group.
The TV companion needs a separate project and app IDs. The generated
.tv-build directory is disposable, so preserve its approved project mapping
outside that directory. No automated submission or invitations are configured
by these checks.

## Display data boundary

The offline display-snapshot module selects one tank and only the latest
numeric value and UTC timestamp per parameter. It has no transport or UI.
It rejects stale sequence numbers within a session and non-schema fields.
Do not send a full backup to a TV. Before enabling transfer, require explicit
pairing and per-tank consent, authenticated encrypted transport, device key
storage, session-bound sequence tracking, revocation and visible staleness
after disconnect. Test rejected peers and lost devices. Do not expose control
commands. Defer multi-writer synchronization until conflict handling is tested.

## Repeating native checks

Run Internal native checks manually on main and choose mobile or tv. Default
runs compile and validate without uploading. With transfer enabled the
workflow requires an approved, unexpired public encryption certificate in
the repository variable LAB_TRANSFER_CERT_PEM. Verify its fingerprint with
the internal recipient. Keep its private key offline and outside GitHub.
Public project artifacts must contain ciphertext only. After downloading,
verify the outer artifact digest, extract package.cms, decrypt locally with
OpenSSL CMS using the matching private key, then compare the package ZIP
SHA-256 with the run log. Discard any failed or mismatched output. Do not
upload the decrypted package or tester screenshots to public issues.

## Phase 2B · 0.9.1 build 2

Use the [Apple design standard](apple-platform-design-standard.md) and [release checklist](beta-release.md). Keep the app on 0.9.1. Distinguish packages with their commit and digest because multiple internal builds can share a version. Do not publish simulator captures as store screenshots.

### Repeatable verification

- Run `npm run beta:check` for type, lint, dependency, configuration, database and mobile browser checks. The 100,000-reading case verifies restored values and order, interrupts a second restore at row 50,001, and checks row counts and foreign keys. The file adapter tests compare a 20 MiB synthetic payload byte for byte. They simulate partial writes. They cannot reproduce OS termination or memory pressure.
- Run the TV sequence in the release checklist. The web session preview uses the tvOS dashboard without a database. Check all nine tiles, directional keys, selection, invalid input, Back, duplicate decimal, Delete, save and session reset. Check the stored TV path separately. Navigation by browser keys does not establish Siri Remote behavior.
- For private copy review after web export, run `PREVIEW_DIR="$(mktemp -d)" bash tests/browser.sh dist previews` with a known private directory in place of the temporary path if needed. Use the eight synthetic captures for composition review only. Capture native screens on matching Apple hardware or simulators before store use.
- Run internal native checks on a disposable simulator. Verify the default launch, appearance changes, enlarged content size, foreground return, termination and relaunch. On hardware, repeat with 24 hours offline, reconnect, deny camera and photo access, schedule and cancel one reminder, and verify a device backup before upgrade. Record peak memory and latency for large restores with Instruments. A browser or Node benchmark is not a device memory measurement.

### Private defect workflow

Send redacted feedback through Mobile support. Keep the original private. Record a ticket ID, time, app version, build, commit, device, OS, appearance, input method, steps, expected and observed result, reproducibility and impact in the private test register. Do not publish images, backups or personal details in GitHub. A public issue may contain a separately reproduced synthetic case only.

| Severity | Example | Action |
| --- | --- | --- |
| Critical | Data loss, cross-tank exposure or unexpected equipment action | Halt distribution, preserve evidence and notify the release owner |
| High | Restore fails, duplicate reminder, startup crash or inaccessible primary action | Block affected build until fixed and retested |
| Medium | Recoverable layout or navigation problem | Assign a fix and retest on the same device class |
| Low | Copy or cosmetic defect | Track through the next design review |

Move each report from received to reproduced, assigned, fixed, verified and closed. Record the fix commit and independent retest evidence. Reopen on recurrence. A release owner must review unresolved findings and all untested hardware before expanding access.
