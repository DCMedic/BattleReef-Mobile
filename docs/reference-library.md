# Reference Library · 0.9.2 (4)

From Inventory, open Add livestock or Add equipment. Type in the name field to search offline. Choose a result to fill the form, then review it before saving. To start from a custom name, choose Use custom name. Clearing the name also clears unchanged suggestions. Quantity and notes are personal fields and stay in the draft.

## Scope

Edition 2 contains 196 livestock entries (62 fish, 128 plants including named cultivars, four invertebrates, two corals) and 54 equipment models. It is a starter selection, not a sales ranking. Each entry includes its reference URL in src/data/catalog.ts or src/data/reference-edition.ts. Aliases include hobby shorthand for search. A habitat affects ranking only. Neither a result nor its position establishes suitability or compatibility. Equipment descriptions identify products without connecting to them.

## Maintenance

Update reference facts against the original source, review aliases and units, update the review date, increment the edition, and update the count tests. Keep names unique per category. The SQLite table is an independent cache populated on first use of each category. Each edition uses a single bound insert for that category. Revisit batching and indexing before scaling beyond the starter set. The bundled catalog is available while SQLite initializes or if cache access fails.

Only standard editable inventory fields are saved. User edits, backups and restored inventory are independent of later catalog changes. Searches do not fetch web pages or send queries to a service. Choose View profile to inspect identification, care or model details before filling in an item. Care summaries distinguish species guidance, group guidance and plant requirements. Links open externally only when tapped. Equipment figures are manufacturer ratings. Model variants can differ. The 196 livestock profiles include 31 species summaries, 37 broader group or variety notes and 128 plant entries. These concise notes do not establish a full care plan.

## Photo credits

Ten existing Wikimedia Commons 500 px JPEG thumbnails are bundled without edits. Individual photographs retain their respective licenses, including share-alike where marked. The app exposes author, source and license in each expanded profile. Asset references live in src/data/reference-photos.ts. Keep these credits with redistributed images.


- [Amphiprion clarkii](https://commons.wikimedia.org/wiki/File:Amphiprion_clarkii_Thailand.jpg) by Silke Baron · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Amphiprion percula](https://commons.wikimedia.org/wiki/File:A._percula.jpg) by CrisisRose · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [Zebrasoma flavescens](https://commons.wikimedia.org/wiki/File:Zebrasoma_flavescens_Luc_Viatour.jpg) by Luc Viatour · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [Paracanthurus hepatus](https://commons.wikimedia.org/wiki/File:Paletten-Doktorfisch_M%C3%BCnster.JPG) by DerHans04 · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [Paracheirodon innesi](https://commons.wikimedia.org/wiki/File:Neonsalmler_Paracheirodon_innesi.jpg) by Holger Krisp · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- [Poecilia reticulata](https://commons.wikimedia.org/wiki/File:Guppy_pho_0048.jpg) by Per Harald Olsen · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- [Trichopodus leerii](https://commons.wikimedia.org/wiki/File:Trichopodus_leerii_Natural_History_Museum_University_of_Pisa.jpg) by Mattia Nocciola · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Nemateleotris magnifica](https://commons.wikimedia.org/wiki/File:Fire_dartfish_%28Nemateleotris_magnifica%29_%2843372442502%29.jpg) by Rickard Zerpe · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Synchiropus splendidus](https://commons.wikimedia.org/wiki/File:Synchiropus_splendidus_2_Luc_Viatour.jpg) by Luc Viatour · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [Lysmata amboinensis](https://commons.wikimedia.org/wiki/File:Lysmata_amboinensis_in_Tropicarium-Oceanarium_Budapest.JPG) by Хомелка · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)

## Acceptance

- Test the initial lookup in airplane mode. Search for Clark, Amphiprion, clakrii, MP-40 and Sicce 9.0. Compare shrimp results in freshwater and reef profiles.
- Select an entry. Check the autofilled values and type. Change a field and save. Check Inventory after a restart and backup restore.
- Select a second entry, replace its full name with a custom one and choose Use custom name. Verify unchanged suggestions clear and manual changes survive.
- Check long names at maximum Dynamic Type, both orientations, keyboard taps and VoiceOver. Verify the active tank remains visible and a suggestion never saves on its own.
