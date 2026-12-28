# Beta 0.9.2 (4) care and recovery checks

Use alongside [native acceptance](build-4-device-acceptance.md). All physical checks below remain pending. Use disposable test records. Keep the original backups separately. No database migration or archive version change is required.

## What the dashboard measures

The latest reading per measured parameter is checked against the current target, including overrides. Coverage counts the applicable parameters measured in the last 30 days. A reef with five in-range parameters out of nine can have 100% target compliance and 56% coverage.

Historical stability needs at least two parameters with readings on three distinct local days each during the last 30 days. For each qualifying parameter, take the final reading on each of its latest three sampling days. Multiply the in-range fraction by the greater of zero and one minus the observed spread divided by target width. Average the results equally and round to a whole percentage. Zero-width targets are excluded from historical scoring. Limited coverage means some applicable parameters lack qualifying history. Changing a target also recalculates history. This heuristic describes logged values and cannot certify animal health.

## Physical checks before release

1. Install over a populated prior build. Check both tanks' original photos offline after restart, after restoring a separate copy and after deleting only that copy. If a managed image is missing, select its original aquarium, choose Restore BattleReef backup and load the original archive. Select Repair missing photos. Confirm no duplicate aquarium, no changed reminders and no overwritten readable photo. A different aquarium or mismatched photo key must never supply a replacement. Open the image and re-export to a separate file to verify the payload.
2. Enter and pick local dates and times with the keyboard open. Check leap day, invalid dates, daylight-saving gaps, cancellation and calendar navigation. Check custom chart dates and backdated readings, activity, acquisition, installation and photo times.
3. Complete and undo an undated task and a timed one-off. Advance a monthly task twice, then undo most recent first. Verify the exact prior due time, retained earlier history, no extra open task, canceled successor notification and one future reminder with original sound preference. Check permission denial and overdue behavior.
4. Record one death in a group of two with and without a suspected cause. Verify active count, timeline, photo association, backup and restore. Cancel and confirm permanent deletion on both inventory types. Verify the other aquarium is unchanged.
5. Switch aquariums from each tab, detail, and form. Check draft cancellation, discard confirmation, correct target data, long names and persistence after relaunch. Confirm single-sample charts and sparse history avoid an unsupported stability score.
6. Repeat on iPhone and iPad with VoiceOver, enlarged text and narrow layouts. Capture actual build ID and test evidence before sign-off.

Run the synthetic inventory walkthrough with bash tests/browser.sh dist check4 after exporting web. No private backups or device screenshots belong in the repository.
