# BattleReef Mobile Beta Release Checklist

## Candidate identity

- Product: BattleReef Mobile
- Marketing version: 0.9.2
- Internal beta build: 5
- iOS bundle identifier: com.battlereef.mobile
- Android package: com.battlereef.mobile
- URI scheme: battlereef
- Distribution target: Internal TestFlight only. Hold Android distribution and all external testing.

## Repository-enforced checks

Before any beta build:

```bash
npm ci
npx playwright install chromium
npm run beta:check
```

The CI pipeline independently verifies:

- TypeScript
- Expo lint
- Expo Doctor
- public Expo configuration generation
- production web export

## EAS profiles

`preview`
- Internal distribution
- Android APK for direct tester installation
- iOS Release configuration

`production`
- Store-compatible iOS Release build
- Android App Bundle
- automatic native build-number/version-code increment

`submit.production`
- Android defaults to the Google Play internal track in draft state
- iOS intentionally contains no App Store Connect identifiers until the authorized account provides them

## Privacy and permissions

Current beta functionality is local-first and does not include advertising, analytics tracking, account telemetry, or cloud synchronization.

Declared user-facing permissions:

- Camera: aquarium photo capture
- Photo library: aquarium visual-history import
- Notifications: local aquarium-care reminders

Microphone access is explicitly disabled for image picking.

The iOS privacy manifest declares no tracking and no app-level collected-data categories. Third-party/native dependency privacy manifests remain the responsibility of their respective packages and must still be verified in the generated production archive before TestFlight submission.

## Internal release sequence

The mobile app is linked to [BattleReef Application](https://expo.dev/accounts/battlereef-ltd/projects/battlereef-application). Verify the owner and project with `eas project:info` from a clean checkout. The simulator build cannot be installed on physical devices. TV has separate identifiers and a separate release process.

1. Confirm the Apple team, agreements and access to Certificates, Identifiers & Profiles. Register or verify the existing bundle ID. Check the App Store Connect record before creating one. Check whether build 5 is available for 0.9.2. If already used, update the candidate numbers and rerun checks.
2. Choose a path. For TestFlight, use `eas build --platform ios --profile internalStore` with authorized distribution credentials. For direct ad hoc testing, register each approved device with `eas device:create` before building with the preview profile. TestFlight does not require device registration.
3. Confirm the Google Play package, highest version code and existing upload certificate before creating or replacing any key. For a Play bundle, run `eas build --platform android --profile internalStore`. Keep the disposable Lab key separate.
4. Review the actual signed packages, permissions, privacy manifests, encryption answers and any store warnings. Check the release identifier, build, signing team and digest. Preserve the approved signing keys in protected storage. Keep account credentials out of Git.
5. After approval, submit only the verified build by its exact ID. Confirm processing succeeds and restrict access to internal testers. Check Play draft status before making any distribution change. No automatic upload or invitation is required to build.
6. Follow the [device checks](phase-2.md) and record results before expanding access. Stop for lost data, unexpected sharing, failed restore, incorrect tank selection or duplicate reminders. Pause distribution and preserve a private backup before any reinstall.

## First beta acceptance criteria

The first distributed beta should not advance beyond internal testing until:

- clean install succeeds on supported iPhone/iPad and Android hardware
- SQLite migrations pass from a fresh install and from at least one previous Alpha database
- create/select multiple aquariums works
- readings, targets, trends, advisories, and husbandry timeline operate offline
- recurring tasks survive app relaunch and local reminders fire correctly
- photo capture/import and managed storage work
- full backup with photo media restores into a separate aquarium
- malformed backup is rejected without database changes
- VoiceOver/TalkBack can identify primary navigation and task completion state
- no external-device control path is exposed
- no unexpected network dependency blocks core operation

## Post-beta gates

Before public store release, complete:

- external privacy-policy publication
- support URL and customer-support contact
- App Store and Google Play screenshots
- store descriptions and keywords
- age/content ratings
- accessibility statement
- beta crash/defect review
- final security and dependency audit
- final Basic/Pro entitlement implementation and store billing configuration

## Build 5 acceptance

Follow the [Build 5 device checklist](build-5-device-acceptance.md) before distribution. Android commands above are reference only.

## Historical 0.9.1 internal test plan

Build 2 uses SQLite schema 10 and backup schema 2. Preserve a private backup
before upgrading an existing installation. Restore always makes a new tank.
Use the mobile preview profile for signed internal testing. Check available
build numbers, signing credentials, bundle IDs and registered testers first.
No store submission is part of the candidate preparation.

1. Install over 0.9.0 on iPhone, iPad, Android phone and tablet. Compare tank
   selection, readings, photos and tasks before and after a cold restart.
2. Rotate during data entry, try split view and enlarged text, and navigate
   with VoiceOver or TalkBack. Repeat in airplane mode.
3. Grant and deny camera, library and reminder permissions. Check local delivery,
   recurrence, import and sharing. Restore a backup with actual image files
   on a low-memory device. Check 20 MiB individual and 100 MiB aggregate limits.
   Verify failure leaves the original tank intact. The automated large test
   uses 10,000 readings and 1,000 photo records with no image bytes.
4. Stop distribution on data loss, missing permissions, broken navigation or
   startup failures. Retain the original database and export before reinstalling.

### Experimental TV companion

Run from the repository root in a clean checkout.

```sh
npm ci
npm run tv:prepare
cd .tv-build
npm ci
export EXPO_TV=1
npx expo prebuild --clean --no-install
npx tsc --noEmit
npx expo export --platform all
cd ..
bash tests/browser.sh .tv-build/dist tv
```

Regenerate after source changes. Use only disposable generated native folders.
For native testing use a Mac with Xcode, install pods and select an Apple TV
destination for the generated workspace. On Android select a TV emulator or
device. Check TV icons, remote focus across nine parameters, decimal entry,
save, error recovery, sleep, restart, storage eviction and Back. Native builds
require their own signing setup for com.battlereef.mobile.tv.

Apple TV clears readings on exit. Android TV stores them locally. This is a single 75-gallon test reef for manually entered water tests. It
does not synchronize, mirror mobile data, send commands or implement the
full mobile app. Use synthetic data only. The web keyboard exercise cannot
establish Siri Remote support.
