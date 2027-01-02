# BattleReef Mobile 0.9.3 (6) · Internal development

Operation BattleReef 1.0 begins with a change to Inventory. The form now shows warnings under the name field. Saving runs the same rules again and still requires confirmation for a conflict. The preview writes nothing and grants no permanent exception. No database schema, backup format, equipment control or permissions change.

## Catalog baseline

Edition 13 adds five GHL devices and includes the [LifeReef](lifereef-skimmers.md) and [NooPsyche](noopsyche-lighting.md) catalogs. Preserve 1,500 livestock and 523 equipment entries. Keep the nine [identity flags](reference-verification.md) and [photo worklist](photo-review.md) open until evidence supports changes. Unrecognized entries and missing warnings provide no assurance of compatibility.

## Edition 13 checks

- In offline Inventory, search for ProfiLux 4 and 4e. Check the model and make sure the base measurements differ. Select the feeder and both Doser 2.2 models. EXT requires an external controller. No record may pair or command hardware.
- View Panda Goby, Pavona Coral and Red Knob Sea Star. Verify the possible match, conflict and spelling correction appear before Add. No warning should imply a confirmed specimen.
- Check a preserved specimen (Alveopora ocellata), an in-water photograph (Neolamprologus brevis) and a text-only listing (Acropora arabensis). Compare source and rights links online. Verify the app still works offline.
- Confirm the release screen displays 0.9.3 (6) in TestFlight and the prior build remains available to existing testers.

## Review record · January 2, 2027

| Surface | Evidence | Status |
| --- | --- | --- |
| Expo web, Chromium, synthetic 75 US gal reef | Offline choice and exact typing, name change, volume and tankmate alerts, Keep Editing, Discard, one confirmed addition, clownfish quantity change | Passed |
| Browser layout, dark app appearance | Inspect the conflict at 320 × 700, 390 × 844, 768 × 1024, 844 × 390 and 1440 × 900. Check enlarged warning text at 320. | Passed |
| iOS simulator and Android emulator | App navigation, keyboard, text sizes, accessibility announcements and platform appearance | Pending |
| Physical iPhone, iPad and Android | Native upgrade, restart, gesture areas, assistive technology and recovery | Pending |

## Native acceptance

Use a disposable aquarium and synthetic data. Back up before upgrading. Record commit, signed build, OS, device, orientation, appearance, text size, input method, actual result and any defect in private test records.

1. Upgrade from Build 5. Repeat the [prior checks](build-5-device-acceptance.md). Verify records, photos, reminders, backup recovery and catalog upgrades without replacing saved equipment.
2. Offline, type Achilles Tang in a 75 US gal reef, then select it. Confirm the volume warning names the tank before pressing Add. Repeat with Fluval 107 and LifeReef VS3-30. Clear the name and check that the old warning disappears.
3. Save the Achilles once with Add Anyway. Select Purple Tang. Check that the existing Achilles is named before Add. Keep Editing preserves fields and Discard saves nothing. Repeat in a different aquarium and verify isolation.
4. In an empty reef, change Ocellaris Clownfish quantity from two to three and back. Verify the group warning appears and clears without a tap on Add.
5. With VoiceOver or TalkBack, verify the announcement, reading order, keyboard dismissal, modal focus and return to the draft. Repeat in portrait and landscape with enlarged text and both system appearances.

Hold distribution on a missed conflict, duplicate save, stale tank name, accessibility blocker or lost data. Reproduce and retest on the same device. If necessary, stop testing and keep Build 5 available. Do not downgrade a live database without a verified backup.
