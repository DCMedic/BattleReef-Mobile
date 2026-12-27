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
