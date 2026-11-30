# Catalog Expansion & Photo Backfill (2026-11-30)

## Scope & Sources Reviewed

This update integrates verified single-SKU oral nicotine and oral smokeless tobacco records from three user-designated retail/brand catalogs and cross-checks corporate attribution, dosage basis (`mg/g` vs. `mg/pouch`), tobacco content, and exact packaging imagery against primary manufacturer disclosures:

1. **ZIMO (`https://zimopouches.com/`)**: 29 active U.S. slim nicotine pouch variants (9 core flavors at `3 mg`, `6 mg`, and `8 mg`, plus `GOA x ZIMO Wintergreen` `6 mg` and `8 mg`), 20 pouches per can. Excludes `Zimo Zero` (`0 mg`) and multi-can variety bundles. Brand HQ affiliation remains unconfirmed because storefront terms do not publish a corporate entity address.
2. **ZAR AirPouch (`https://zarpouch.com/collections/all-products`)**: 42 ultra-thin (`< 1 mm`, `100 mg` per film, `2 g` / `4 g` net) DuraPress oral nicotine films spanning `3 mg`, `6 mg`, `9 mg`, `16 mg`, and `35 mg`, including 20-piece cans (`Taxes BBQ 6 mg` included) and four 40-piece containers (`SuperPass` variants). Explicitly classified under `nicotine-films` (`formatId: "film"`) per project taxonomy decision. Excludes `0 mg` `Energy AirPouch`, caffeine-only `50MG Coffee AirPouch`, apparel, shipping add-ons, and multi-can packs.
3. **Engu Pouches (`https://engupouches.com/snus/` & `/nicotine-strips/`)**: 203 net non-duplicate SKUs added after deduplicating overlapping `ZYN`, `VELO`, `LOOP`, and `CLEW` variants and excluding zero-nicotine `/energy-pouches/` caffeine products and `/merch/`.

## Primary Verification & Retailer Error Corrections

- **Tobacco vs. Tobacco-Free Corrections**: Retail specification tables on `engupouches.com` mislabeled `Oden's`, `Siberia`, `XR General Slim White`, `General ONE Vit White Portion`, `Göteborgs Rapé XR`, and `ONE Blå` as `"Tobacco-free: Yes"`. All 12 Swedish snus records were cross-checked against Swedish Smokeless Solutions AB (`swedishsmokeless.com`) and Swedish Match AB (`swedishmatch.com`) and entered with `containsTobacco: true`, `tobaccoFree: false`, and `categoryId: "oral-smokeless-tobacco"`.
- **Dosage Basis (`mg/g` vs. `mg/pouch`) & Country Registry Corrections**:
  - **ICEBERG** (`ICEBERG TOBACCO Sp. z o.o.`, ul. Grzybowska 87, 00-844 Warsaw, Poland, verified on `icebergtobacco.com/about/`): `Medium` (`20 mg/g` = `12 mg` per `0.6 g` pouch) and `ICEBERG Strip` (`11 mg` per non-dissolvable strip, 55 strips/pack on `icebergstrips.com`) are recorded with primary-verified dosage; ambiguous storefront `100 mg` / `120 mg` / `Hardcore 160 mg` cans remain `"pending"` with explicit notes avoiding unverified `mg/pouch` assertions.
  - **CUBA & BARON** (`Nikotabako Sp. z o.o.`, ul. Sokołowska 47A, 05-806 Sokołów, Poland, verified on `nicotobacco.eu/contact/` and `/shop/`): verified in Poland (`baron` `50 mg` = `77 mg/g`; `cuba` `10.4` / `15.6` / `43` / `50 mg` per pouch) rather than Czechia as misprinted on third-party retail tables.
  - **PABLO & KILLA** (`N.G.P Tobacco ApS`, Industriparken 35, 9610 Haverslev, Denmark, `ngptobacco.dk/who-we-are/`): added under confirmed brand country `Denmark`.
  - **Helwit** (`Yoik AB`, Gransholm / Växjö, Sweden, `yoikab.com/about-us/`) & **NOTO** (`Habit Factory in Sweden AB`, Sweden): added under `Sweden`.
  - **EGP** (`egpouch.com/what-egp/` disclosing China headquarters and factory): added under `China`.
- **Broken Storefront Images Excluded**: Five Engu listings whose `og:image` returned `404` (`helwit-wintermint-4-5mg`, `iceberg-arasaka-12mg`, `iceberg-black-12mg`, `iceberg-blackcurrant-12mg`, `iceberg-cherry-12mg`) retain explicit missing-photo placeholders rather than mismatched or icon assets.

## Cross-Catalog Exact-Variant Photo Backfill

Exact flavor, strength, format, and pack-count matching against `nicokick.com`, `northerner.com/uk/`, `chemist-4-u.com`, and `engupouches.com` verified **212** exact-variant packaging photographs (`HTTP 200`, `image/*`) for previously unpictured or pack-reference SKUs across `VELO`, `FRE`, `CLEW`, `zone`, `Nordic Spirit`, `Rogue`, `Sesh+`, `Lucy`, `ALP`, `on!`, `Grizzly`, `Nicorette`, `Après`, `Juice Head`, `LOOP`, `THOR`, and `Skruf Superwhite`.

## Product Removals & Resulting Database Totals (V3.2.0)

- **Removed Records:** Per project direction on `2026-11-30`, the three previously owner-supplied `HUABAO` product entries (`huabao-incootine-nf1-oral-film`, `huabao-incootine-nf2-aero-pouch`, `huabao-incootine-mo-gel-pouch`) and their two unused infographic assets (`public/products/huabao-incootine-aero-pouch-infographic.png`, `public/products/huabao-incootine-gel-pouch-infographic.png`) were deleted while retaining the `HUABAO` brand profile and Chinese group attribution.
- **Variants:** `1,034` (`+274` added, `-3` removed) across **`603`** families (`528` families with matched variant images)
- **Brands:** `96` (`+14`: `32` consumer & R&D oral nicotine, `2` licensed OTC NRT, `11` current oral smokeless tobacco, `51` historical/archive)
- **Exact-Variant Photos:** `894` matched (`86.5%`), `140` pending/missing placeholders
- **Confirmed Brand Countries:** `9` (`China`, `Denmark`, `India`, `Japan`, `Poland`, `Russia`, `South Korea`, `Sweden`, `United States`), `60` unconfirmed
