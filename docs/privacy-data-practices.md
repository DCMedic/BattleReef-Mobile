# BattleReef Mobile Privacy and Data Practices

## Beta position

BattleReef Mobile is designed local-first. Core aquarium records, maintenance data, inventory, photo history, analyses, reminders, backups, and restores operate without a BattleReef cloud account.

## Data stored on the device

Depending on user activity, BattleReef may store:

- aquarium identity and system volume
- water-test measurements and notes
- custom parameter targets
- maintenance tasks and completion history
- husbandry events
- livestock records
- equipment records and service history
- aquarium photographs and capture metadata
- locally generated advisory/trend results derived from those records

## Device permissions

Camera access is used only when the user chooses to capture an aquarium photo.

Photo-library access is used only when the user chooses to import a photo.

Notification permission is used for local care reminders.

Microphone permission is not requested by BattleReef's image-picker configuration.

## Network and tracking

The beta architecture does not require BattleReef cloud services for core use and does not intentionally implement advertising tracking or cross-app tracking.

Any future account, subscription, analytics, crash-reporting, or cloud-sync capability must receive a separate privacy review before enablement.

## User data control

Users can export a versioned BattleReef backup and a CSV water-test history. Full schema-v2 backups can include readable BattleReef-managed photo files.

Restore operations validate the archive before database modification and import restored data as a separate aquarium rather than overwriting existing aquariums.

## Release review requirement

This document describes the repository's intended beta behavior. Store privacy disclosures must be verified against the actual generated iOS/Android production binaries and any services enabled at distribution time.

## 0.9.1 internal review

Generated iOS usage strings cover camera and photo library access. The app
declares no tracking or collection. Android requests removal of microphone,
overlay and legacy storage permissions during manifest merging. Verify the
final merged manifest, library privacy declarations, local reminders and
allow/deny paths on signed builds. Test older supported Android photo pickers
with storage permissions blocked. Exported JSON can contain readable notes
and photo data. Keep test backups in private storage.

Android TV uses a local test database. Apple TV test readings are session-only. The TV
target excludes the mobile photo picker, sharing and notification modules.
