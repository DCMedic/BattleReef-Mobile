# Reference Library · 0.9.2 (4)

From Inventory, open Add livestock or Add equipment. Type in the name field to search offline. Choose a result to fill the form, then review it before saving. To start from a custom name, choose Use custom name. Clearing the name also clears unchanged suggestions. Quantity and notes are personal fields and stay in the draft.

## Scope

Edition 1 contains 32 livestock and 18 equipment entries. It is a starter selection, not a sales ranking. Each entry includes its reference URL in src/data/catalog.ts. Aliases include hobby shorthand for search. A habitat affects ranking only. Neither a result nor its position establishes suitability or compatibility. Equipment descriptions identify products without connecting to them.

## Maintenance

Update reference facts against the original source, review aliases and units, update the review date, increment the edition, and update the count tests. Keep names unique per category. The SQLite table is an independent cache populated on first use of each category. Each edition uses a single bound insert for that category. Revisit batching and indexing before scaling beyond the starter set. The bundled catalog is available while SQLite initializes or if cache access fails.

Only standard editable inventory fields are saved. User edits, backups and restored inventory are independent of later catalog changes. Searches do not fetch web pages or send queries to a service. Photos, standalone detail pages, care recommendations and independent downloads are outside this edition.

## Acceptance

- Test the initial lookup in airplane mode. Search for Clark, Amphiprion, clakrii, MP-40 and Sicce 9.0. Compare shrimp results in freshwater and reef profiles.
- Select an entry. Check the autofilled values and type. Change a field and save. Check Inventory after a restart and backup restore.
- Select a second entry, replace its full name with a custom one and choose Use custom name. Verify unchanged suggestions clear and manual changes survive.
- Check long names at maximum Dynamic Type, both orientations, keyboard taps and VoiceOver. Verify the active tank remains visible and a suggestion never saves on its own.
