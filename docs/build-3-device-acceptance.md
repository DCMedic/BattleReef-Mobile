# BattleReef Mobile 0.9.1 (3) device acceptance

**Status | Prepared, awaiting physical tests.** Use the installed 0.9.1 (3) binary. The Build 4 Reference Library is outside this test. The reference for these steps is main at `d67ff0da9bc04c3b291479fc44c2fb1bb70a55f3`, where app.json records build 3. The older Build 2 description in the release checklist predates this configuration. Confirm the installed version and build in TestFlight before recording evidence.

## Set up

Use a synthetic aquarium on each available device. Before upgrading an existing install, export a private full backup with media, confirm that the file is readable in Files and retain a second copy outside app storage. Leave real aquariums untouched. Never uninstall the only copy. Record device, OS, install path (upgrade or clean), time zone, permissions and initial counts. Keep exports private. Attach only redacted screenshots and synthetic records to a defect.

Create a 75 US gallon reef called Acceptance 3. Record one livestock item, one pump, a note and one nonpersonal photo. Enter eight temperature readings on consecutive dates, in order, in °F (77.6, 77.8, 78.0, 78.2, 78.1, 78.3, 78.0, 78.2). Set one daily reminder with sound and a second silent reminder a few minutes ahead. Use an unlocked test device with notification delivery enabled and a known volume and Focus state.

## Record one copy per device

Device / OS ______   Installed version / build ______   Date / tester ______   Upgrade from ______   Backup verified ______

| ID | Exercise and expected result | Pass / fail / blocked | Evidence or issue |
| --- | --- | --- | --- |
| 01 | Cold-launch offline. Select the reef, restart and confirm selection, counts, photo and latest reading of 78.2 °F. On upgrade compare original records and task settings. | | |
| 02 | Switch chart windows, series, bars and insights. Verify dates, units, newest point and that the correct tank is shown. Change orientation during entry. Text and controls remain reachable. | | |
| 03 | Deny then allow notifications. Verify understandable recovery, audible versus silent delivery with the app backgrounded, local due time after restart, one next occurrence after completion and no duplicate alert after editing or cancelling. | | |
| 04 | Deny and then grant camera and photo access. Verify graceful cancellation and photo persistence after reopening offline. | | |
| 05 | Export CSV and full backup with actual media. Restore as a new aquarium. Compare all counts, visible photo content, units, note, due times, recurrence and sound settings. Confirm the source aquarium is unchanged. | | |
| 06 | On a duplicate synthetic JSON export only, change a parameter to an unknown key. Import must reject it without partially creating a tank or changing the source. | | |
| 07 | Test VoiceOver, largest text, keyboard and landscape on iPhone and iPad, including iPad split view. Confirm focus order and spoken task state. Record Android/TalkBack separately if testing Android. | | |
| 08 | Return to airplane mode and relaunch. Confirm charts, editing, tasks and photo access work without an account or device connection. Confirm there is no equipment command path. | | |

SQLite version 11 adds reminder sound and the chart history index. Backup format 2 limits each media file to 20 MiB and the combined media to 100 MiB. For boundary testing, use disposable fixtures only and check rejection above each limit without data loss.

Stop distribution for data loss, startup failure, broken navigation or permission failures. Preserve the original export and installation. Log the case ID, device, exact reproduction steps, expected and observed behavior and severity. Retest affected cases after a fix. A blocked or blank case remains open. Record a separate decision for Build 3 before attributing any result to Build 4.

Decision ______   Open defects ______   Reviewer and date ______
