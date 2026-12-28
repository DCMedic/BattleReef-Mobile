# Reference Library · 0.9.2 (4)

From Inventory, open Add livestock or Add equipment. Type in the name field to search offline. Choose a result to fill the form, then review it before saving. To start from a custom name, choose Use custom name. Clearing the name also clears unchanged suggestions. Quantity and notes are personal fields and stay in the draft.

## Scope

Edition 3 contains 500 profiles. The 396 livestock profiles include 137 fish, 128 plants including named cultivars, 54 invertebrates and 77 corals. The 104 equipment models include region-specific pump ratings. Sources are in src/data/catalog.ts, src/data/reference-edition.ts and src/data/marine-edition.ts.

LiveAquaria supplies the listing identities and short care facts for 75 additional marine fish, 75 coral entries and 50 marine invertebrates. Counts include named trade varieties. Genus-only listings retain their original uncertainty. Supplier guidance is a starting point for research. Check adult size, compatibility, hazards and specialist needs before stocking. Photos illustrate species and may differ from the exact color form. No retailer photos are bundled. Aliases include hobby shorthand for search. A habitat affects ranking only. Neither a result nor its position establishes suitability or compatibility. Equipment descriptions identify products without connecting to them.

## Maintenance

Update reference facts against the original source, review aliases and units, update the review date, increment the edition, and update the count tests. Keep names unique per category. The SQLite table is an independent cache populated on first use of each category. Each edition uses a single bound insert for that category. Revisit batching and indexing before scaling beyond the starter set. The bundled catalog is available while SQLite initializes or if cache access fails.

Only standard editable inventory fields are saved. User edits, backups and restored inventory are independent of later catalog changes. Searches do not fetch web pages or send queries to a service. Choose View profile to inspect identification, care or model details before filling in an item. Care summaries distinguish species guidance, group guidance and plant requirements. Links open externally only when tapped. Equipment figures are manufacturer ratings. Model variants can differ. The original 196 livestock profiles include 31 species summaries, 37 broader group or variety notes and 128 plant entries. These concise notes do not establish a full care plan.

## Photo credits

35 Wikimedia Commons 500 px JPEG thumbnails are bundled without edits. Individual photographs retain their respective licenses, including share-alike where marked. The app exposes author, source and license in each expanded profile. Asset references live in src/data/reference-photos.ts. Keep these credits with redistributed images.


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

- [Amphiprion perideraion](https://commons.wikimedia.org/wiki/File:Pez_payaso_rosado_%28Amphiprion_perideraion%29%2C_Anilao%2C_Filipinas%2C_2023-08-25%2C_DD_101.jpg) by Diego Delso · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Acanthurus japonicus](https://commons.wikimedia.org/wiki/File:Japanese_surgeonfish_%28Acanthurus_japonicus%29_%2829554756588%29.jpg) by Rickard Zerpe · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Acanthurus triostegus](https://commons.wikimedia.org/wiki/File:Convict_Surgeonfish%2C_Acanthurus_triostegus.jpg) by brian.gratwicke · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Zebrasoma velifer](https://commons.wikimedia.org/wiki/File:Pacific_sailfin_tang_%28Zebrasoma_velifer%29_Moorea.jpg) by Charles J. Sharp · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Lysmata debelius](https://commons.wikimedia.org/wiki/File:Fire_shrimp.JPG) by Eacesar · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [Stenopus hispidus](https://commons.wikimedia.org/wiki/File:Boxer_shrimp_at_Batu_Moncho.JPG) by Alexander Vasenin · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [Tridacna crocea](https://commons.wikimedia.org/wiki/File:Tridacna_crocea_recorte.jpg) by Nick Hobgood · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [Clibanarius tricolor](https://commons.wikimedia.org/wiki/File:Hermit_crab_cropped.jpg) by RevolverOcelot · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [Centropyge bicolor](https://commons.wikimedia.org/wiki/File:Centropyge_bicolor.jpg) by Julie Bedford, NOAA Photo Library · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Euphyllia glabrescens](https://commons.wikimedia.org/wiki/File:Euphyllia_glabrescens.jpg) by Ryan Boren · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Tridacna maxima](https://commons.wikimedia.org/wiki/File:Tridacna_maxima.jpg) by Kyle Van Houtan · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- [Mespilia globulus](https://commons.wikimedia.org/wiki/File:Mespilia_globulus_2zz.jpg) by David J. Stang · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Linckia laevigata](https://commons.wikimedia.org/wiki/File:Linckia_laevigata_2.jpg) by Akram AB · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Plerogyra sinuosa](https://commons.wikimedia.org/wiki/File:Plerogyra_sinuosa.jpg) by Esquilo · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [Acanthurus achilles](https://commons.wikimedia.org/wiki/File:Acanthurus_achilles.jpg) by Jean · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Amblyeleotris yanoi](https://commons.wikimedia.org/wiki/File:Amblyeleotris_yanoi_32459388.jpg) by Georgina Jones · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Halichoeres richmondi](https://commons.wikimedia.org/wiki/File:Richmond%27s_wrasse_%28Halichoeres_richmondi%29.jpg) by Rickard Zerpe · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Nardoa galatheae](https://commons.wikimedia.org/wiki/File:Nardoa_galatheae.JPG) by Sébastien Stradal · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- [Paguristes cadenati](https://commons.wikimedia.org/wiki/File:Paguristes_cadenati.jpg) by Andreas März from Darmstadt, Germany · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Odontodactylus scyllarus](https://commons.wikimedia.org/wiki/File:Odontodactylus_scyllarus.jpg) by Thierry Peres · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [Acropora secale](https://commons.wikimedia.org/wiki/File:Acropora_secale%2C_Mer.JPG) by Paul Muir · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [Cynarina lacrymalis](https://commons.wikimedia.org/wiki/File:Cynarina_lacrymalis.jpeg) by Zoe Richards (Australian Museum) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- [Ricordea yuma](https://commons.wikimedia.org/wiki/File:Ricordea_yuma.jpg) by Will Thomas · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- [Heliofungia actiniformis](https://commons.wikimedia.org/wiki/File:Heliofungia_actiniformis_r.jpg) by Josuevg · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- [Pavona maldivensis](https://commons.wikimedia.org/wiki/File:Pavona_maldivensis.jpg) by Zarinah Waheed, Francesca Benzoni, Sancia E. T. van der Meij · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Acceptance

- Test the initial lookup in airplane mode. Search for Clark, Amphiprion, clakrii, MP-40 and Sicce 9.0. Compare shrimp results in freshwater and reef profiles.
- Select an entry. Check the autofilled values and type. Change a field and save. Check Inventory after a restart and backup restore.
- Select a second entry, replace its full name with a custom one and choose Use custom name. Verify unchanged suggestions clear and manual changes survive.
- Check long names at maximum Dynamic Type, both orientations, keyboard taps and VoiceOver. Verify the active tank remains visible and a suggestion never saves on its own.
