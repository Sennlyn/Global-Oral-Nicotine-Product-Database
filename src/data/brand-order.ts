export const PRIORITY_NICOTINE_BRANDS = [
  "zyn",
  "velo",
  "on-plus",
  "zimo",
  "zar",
  "iceberg",
  "loop",
  "klint",
  "apres",
  "helwit",
  "noto",
  "lucy",
  "rogue",
  "fre",
  "on",
  "cuba",
  "killa",
  "pablo",
  "ace",
  "skruf-superwhite",
  "nordic-spirit",
  "zone",
  "alp",
  "thor",
  "grizzly-pouches",
  "clew",
  "sesh",
  "juice-head",
  "egp",
  "baron",
  "pixotine",
  "huabao",
] as const;

export const NRT_BRAND_IDS = new Set(["nicorette", "nicotinell"]);

export const CURRENT_TOBACCO_ORDER = [
  "general",
  "goteborgs-rape",
  "one",
  "grov",
  "kapten",
  "kaliber",
  "odens",
  "siberia",
  "copenhagen",
  "americas-best-chew",
  "oliver-twist",
] as const;

export const ORAL_FIRST_CATEGORY_ORDER = [
  "nicotine-pouches",
  "nicotine-films",
  "nicotine-gum-confectionery",
  "nicotine-lozenges-solids",
  "other-oral-nicotine",
  "oral-smokeless-tobacco",
] as const;

export const FEATURED_BRAND_SEQUENCE: readonly string[] = [
  ...PRIORITY_NICOTINE_BRANDS,
  "nicorette",
  "nicotinell",
  ...CURRENT_TOBACCO_ORDER,
];
