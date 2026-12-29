# BattleReef Mobile 0.9.2 (5)

Internal candidate only. Native acceptance is pending. Preserve Build 4 and its tester assignments. Record the candidate commit, signed build ID, OS, device, tester, date, result and private evidence per run. Use synthetic data and back up existing records first.

## Device checks

Repeat [Build 4 regressions](build-4-device-acceptance.md) on iPhone and iPad. Record simulator results separately.

1. Upgrade from Build 4, cold launch offline and verify the selected aquarium, records, reminders, inventory and photo recovery. Check that selectors sit below page headings and drafts survive a canceled change.
2. In a 200 US gal reef, add a Purple Tang and Yellow Mimic Tang. Try adding an Achilles Tang without opening its profile. Both residents must be named. Repeat with a 75 US gal reef and confirm the minimum volume warning remains. Compare with the profile preview.
3. Keep Editing preserves the draft. Discard saves nothing. Add Anyway creates exactly one record. Reopen offline and verify persistence. Reverse the order of the pair. Repeat with a resident nickname and scientific name.
4. Switch tanks and test quarantined, removed and deceased residents. No stale pair warnings should appear. Test custom entries, a same-species clownfish pair versus three, bettas, shrimp and sea stars. Absence of a warning never establishes compatibility.
5. Try a marine animal in freshwater and a Fluval 107 in 75 US gal. Verify warnings without opening a profile. Confirm Acanthurus pyroferus and EcoTech Marine VorTech MP40 QD retain their spelling in Inventory.
6. Check VoiceOver focus, enlarged text, portrait, landscape and split view. Reach every warning action. Verify the red permanent delete action and outlined Cancel on disposable records. Cancel must preserve data. Verify lifecycle changes keep history.
7. Follow [release security](release-security.md) and the [release checklist](beta-release.md) on the exact revision. No signing, upload, tester changes, external testing or public release are authorized by this document.

## Offline rule evidence and limits

Rules use active individuals in the selected aquarium. Only exact, recognized identifiers participate. Warnings are symmetric in entry order. Profile previews assume one new individual. Saving uses the entered quantity. No network lookups, blanket approval, sex inference, predicted bioload or permanent override.

- [Achilles Tang](https://www.liveaquaria.com/products/achilles-tang-expert-only) and [Purple Tang](https://www.liveaquaria.com/products/purple-tang-blemished) inform the selected surgeonfish and Zebrasoma aggression warnings.
- [Clownfish](https://www.bulkreefsupply.com/content/post/how-to-care-for-clownfish) covers mixed species and groups larger than a pair.
- [Bettas](https://www.aqueon.com/articles/what-fish-can-live-with-bettas) informs the conditional male aggression caution.
- [Harlequin Shrimp](https://www.liveaquaria.com/products/harlequin-shrimp) and [Antennata Lionfish](https://www.liveaquaria.com/products/antennata-lionfish) inform potential predation on selected sea stars and small shrimp. Actual size, behavior and housing require separate review.

## Proposed TestFlight description

BattleReef Mobile is an offline aquarium logbook for iPhone and iPad. Track water readings, maintenance, livestock, equipment and photos. Review trends, check selected compatibility risks and restore backups on your device. BattleReef does not control aquarium equipment.

## Proposed What to Test

Try changing aquariums, adding livestock and equipment, and reviewing warnings with and without opening a profile. Check that Keep Editing, Discard and Add Anyway behave as expected. Verify inventory labels, deletion safeguards and offline backup recovery using sample records. Report the device, OS and steps with any issue.
