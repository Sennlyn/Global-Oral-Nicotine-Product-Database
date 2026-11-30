import type { Brand, Manufacturer, Product, Source } from "@/types/catalog";

const syncDate = "2026-11-30";
const src = (id: string, sourceName: string, sourceUrl: string, sourceType: Source["sourceType"]): Source => ({
  id, sourceName, sourceUrl, sourceType, accessedAt: syncDate, verifiedAt: syncDate,
});

export const storefrontManufacturers: Manufacturer[] = [
  {
    id: "nikotabako-sp-zoo",
    slug: "nikotabako-sp-zoo",
    name: "Nikotabako Sp. z o.o.",
    country: "Poland",
    officialWebsite: "https://nicotobacco.eu/",
    sources: [src("nikotabako-contact", "Nicotobacco official contact page: ul. Sokołowska 47A, 05-806 Sokołów, Poland", "https://nicotobacco.eu/contact/", "manufacturer")],
  },
  {
    id: "iceberg-tobacco-sp-zoo",
    slug: "iceberg-tobacco-sp-zoo",
    name: "ICEBERG TOBACCO Sp. z o.o.",
    country: "Poland",
    officialWebsite: "https://icebergtobacco.com/",
    sources: [src("iceberg-about", "ICEBERG Tobacco official page: ul. Grzybowska 87, 00-844 Warsaw, Poland", "https://icebergtobacco.com/about/", "manufacturer")],
  },
  {
    id: "ngp-tobacco-aps",
    slug: "ngp-tobacco-aps",
    name: "N.G.P Tobacco ApS",
    country: "Denmark",
    officialWebsite: "https://ngptobacco.dk/",
    sources: [src("ngp-who-we-are", "N.G.P Tobacco ApS official page: Industriparken 35, 9610 Haverslev, Denmark", "https://ngptobacco.dk/who-we-are/", "manufacturer")],
  },
  {
    id: "yoik-ab",
    slug: "yoik-ab",
    name: "Yoik AB",
    country: "Sweden",
    officialWebsite: "https://yoikab.com/",
    sources: [src("yoik-about", "Yoik AB official page: Gransholm, Växjö, Sweden (ISO 9001/14001/45001)", "https://yoikab.com/about-us/", "manufacturer")],
  },
  {
    id: "habit-factory-sweden",
    slug: "habit-factory-sweden",
    name: "Habit Factory in Sweden AB",
    country: "Sweden",
    officialWebsite: "https://noto-allwhite.se/",
    sources: [src("habit-factory-noto", "NOTO official brand domain (Habit Factory in Sweden AB)", "https://www.noto-allwhite.se/", "official-brand")],
  },
  {
    id: "egp-china",
    slug: "egp-china",
    name: "EGP (China headquarters)",
    country: "China",
    officialWebsite: "https://egpouch.com/",
    sources: [src("egp-what", "EGP official corporate page stating China headquarters and factory", "https://egpouch.com/what-egp/", "manufacturer")],
  },
  {
    id: "swedish-smokeless-solutions",
    slug: "swedish-smokeless-solutions",
    name: "Swedish Smokeless Solutions AB (formerly GN Tobacco)",
    country: "Sweden",
    officialWebsite: "https://swedishsmokeless.com/",
    sources: [src("swedish-smokeless-about", "Swedish Smokeless official site: Varggatan 13, 749 40 Enköping, Sweden", "https://swedishsmokeless.com/", "manufacturer")],
  },
];

export const storefrontBrands: Brand[] = [
  {
    id: "zimo", slug: "zimo", name: "ZIMO", officialWebsite: "https://zimopouches.com/",
    brandCountryBasis: { en: "Brand storefront operates at zimopouches.com for the U.S. retail market; corporate legal entity and headquarters address are not publicly disclosed.", zh: "品牌官网以美国零售为主，但网站未公开具体法人实体与总部注册地址，品牌归属待进一步核实。" },
    localizedDescription: { en: "Tobacco-free slim nicotine pouches spanning 3 mg, 6 mg, and 8 mg across nine core flavors.", zh: "无烟草细长尼古丁袋品牌，涵盖 3、6、8 毫克三档强度与多款果味及薄荷配方。" },
    sources: [src("zimo-store", "ZIMO official storefront", "https://zimopouches.com/", "official-brand")],
    verificationStatus: "verified", lastVerified: syncDate,
  },
  {
    id: "zar", slug: "zar", name: "ZAR AirPouch", officialWebsite: "https://zarpouch.com/collections/all-products",
    brandCountryBasis: { en: "Marketed via zarpouch.com primarily in the United States; corporate ownership and primary headquarters require further public registry confirmation.", zh: "以 zarpouch.com 面向美国市场销售，具体企业归属与总部所在地尚待公开工商注册资料进一步核实。" },
    localizedDescription: { en: "DuraPress ultra-thin (< 1 mm, 0.1 g) oral nicotine films sold in 20- and 40-piece rectangular tins from 3 mg to 35 mg.", zh: "采用 DuraPress 工艺的超薄（< 1 mm、0.1 g/片）口含尼古丁膜品牌，提供 3–35 毫克及 20/40 片规格。" },
    sources: [src("zar-store", "ZAR official AirPouch catalog", "https://zarpouch.com/collections/all-products", "official-brand")],
    verificationStatus: "verified", lastVerified: syncDate,
  },
  {
    id: "iceberg", slug: "iceberg", name: "ICEBERG", officialWebsite: "https://icebergtobacco.com/",
    parentCompany: "ICEBERG TOBACCO Sp. z o.o.", manufacturerIds: ["iceberg-tobacco-sp-zoo"], brandCountry: "Poland", countryOfOrigin: "Poland",
    brandCountryBasis: { en: "ICEBERG TOBACCO Sp. z o.o. discloses its Warsaw headquarters and Polish manufacturing facility on icebergtobacco.com.", zh: "ICEBERG TOBACCO Sp. z o.o. 在官网披露其华沙总部及波兰自有工厂，据此归属波兰。" },
    localizedDescription: { en: "Polish manufacturer producing slim nicotine pouches and non-dissolvable ultra-thin ICEBERG Strip 11 mg oral films.", zh: "波兰口含尼古丁制造品牌，涵盖细长尼古丁袋及不可溶超薄口含贴条（ICEBERG Strip 11 mg）。" },
    sources: [src("iceberg-home", "ICEBERG Tobacco official website", "https://icebergtobacco.com/about/", "manufacturer"), src("iceberg-strips-home", "ICEBERG Strips official website", "https://icebergstrips.com/", "official-brand")],
    verificationStatus: "verified", lastVerified: syncDate,
  },
  {
    id: "cuba", slug: "cuba", name: "CUBA", officialWebsite: "https://nicotobacco.eu/",
    parentCompany: "Nikotabako Sp. z o.o.", manufacturerIds: ["nikotabako-sp-zoo"], brandCountry: "Poland", countryOfOrigin: "Poland",
    brandCountryBasis: { en: "Nicotobacco identifies Nikotabako Sp. z o.o. in Sokołów, Poland as the manufacturer of the CUBA range.", zh: "Nicotobacco 官网列明波兰索科武夫（Sokołów）企业 Nikotabako Sp. z o.o. 为 CUBA 制造商。" },
    localizedDescription: { en: "Polish nicotine pouch range split across White (10.4 mg), Ninja (15.6 mg), and high-strength Black (43–50 mg) lines.", zh: "波兰制造的高覆盖口含尼古丁袋品牌，包含 White（10.4 mg）、Ninja（15.6 mg）及 Black（43–50 mg）系列。" },
    sources: [src("cuba-mfg", "Nicotobacco official shop & contact", "https://nicotobacco.eu/shop/", "manufacturer")],
    verificationStatus: "verified", lastVerified: syncDate,
  },
  {
    id: "baron", slug: "baron", name: "BARON", officialWebsite: "https://nicotobacco.eu/",
    parentCompany: "Nikotabako Sp. z o.o.", manufacturerIds: ["nikotabako-sp-zoo"], brandCountry: "Poland", countryOfOrigin: "Poland",
    brandCountryBasis: { en: "Nicotobacco identifies Nikotabako Sp. z o.o. in Sokołów, Poland as the manufacturer of BARON nicotine pouches.", zh: "Nicotobacco 官网将 BARON 列入波兰企业 Nikotabako Sp. z o.o. 旗下产品线。" },
    localizedDescription: { en: "High-strength 50 mg per pouch (77 mg/g) slim nicotine pouch line produced by Nikotabako Sp. z o.o.", zh: "波兰 Nikotabako Sp. z o.o. 旗下高浓度（50 mg/袋、77 mg/g）细长型尼古丁袋系列。" },
    sources: [src("baron-mfg", "Nicotobacco official shop", "https://nicotobacco.eu/shop/", "manufacturer")],
    verificationStatus: "verified", lastVerified: syncDate,
  },
  {
    id: "pablo", slug: "pablo", name: "PABLO", officialWebsite: "https://ngptobacco.dk/",
    parentCompany: "N.G.P Tobacco ApS", manufacturerIds: ["ngp-tobacco-aps"], brandCountry: "Denmark", countryOfOrigin: "Denmark",
    brandCountryBasis: { en: "N.G.P Tobacco ApS identifies its headquarters at Industriparken 35, Haverslev, Denmark and names PABLO as its flagship all-white brand.", zh: "N.G.P Tobacco ApS 官网披露丹麦哈弗斯莱夫总部及生产基地，并明确拥有 PABLO 品牌。" },
    localizedDescription: { en: "Danish high-strength nicotine pouch brand across Gold Edition (17 mg), Danger Strong (24–35 mg), and Exclusive (30 mg) series.", zh: "丹麦 N.G.P Tobacco 旗下高强度尼古丁袋品牌，包含 Gold（17 mg）、Danger Strong（24/35 mg）与 Exclusive（30 mg）。" },
    sources: [src("pablo-ngp", "N.G.P Tobacco ApS brands page", "https://ngptobacco.dk/our-brands-and-innovations/", "manufacturer")],
    verificationStatus: "pending", lastVerified: syncDate,
  },
  {
    id: "killa", slug: "killa", name: "KILLA", officialWebsite: "https://ngptobacco.dk/",
    parentCompany: "N.G.P Tobacco ApS", manufacturerIds: ["ngp-tobacco-aps"], brandCountry: "Denmark", countryOfOrigin: "Denmark",
    brandCountryBasis: { en: "N.G.P Tobacco ApS (Haverslev, Denmark) owns and manufactures KILLA tobacco-free pouches.", zh: "丹麦 N.G.P Tobacco ApS 官网列明其研发并生产 KILLA 无烟草尼古丁袋品牌。" },
    localizedDescription: { en: "Slim tobacco-free nicotine pouches (12.8–13.2 mg per pouch) produced by N.G.P Tobacco ApS.", zh: "丹麦 N.G.P Tobacco 旗下细长型无烟草尼古丁袋品牌，单袋规格约 12.8–13.2 毫克。" },
    sources: [src("killa-ngp", "N.G.P Tobacco ApS brands page", "https://ngptobacco.dk/our-brands-and-innovations/", "manufacturer")],
    verificationStatus: "pending", lastVerified: syncDate,
  },
  {
    id: "helwit", slug: "helwit", name: "Helwit", officialWebsite: "https://www.helwit.com/",
    parentCompany: "Yoik AB", manufacturerIds: ["yoik-ab"], brandCountry: "Sweden", countryOfOrigin: "Sweden",
    brandCountryBasis: { en: "Yoik AB states that Helwit is developed and exclusively manufactured at its facility in Gransholm outside Växjö, Sweden.", zh: "Yoik AB 官网说明 Helwit 源于瑞典并于韦克舍郊外 Gransholm 工厂独立生产。" },
    localizedDescription: { en: "Swedish tobacco-free slim pouches manufactured by Yoik AB spanning 3.5 mg to 7.5 mg per pouch.", zh: "瑞典 Yoik AB 生产的细长型无烟草尼古丁袋品牌，单袋浓度覆盖 3.5–7.5 毫克。" },
    sources: [src("helwit-yoik", "Yoik AB About page", "https://yoikab.com/about-us/", "manufacturer")],
    verificationStatus: "pending", lastVerified: syncDate,
  },
  {
    id: "noto", slug: "noto", name: "NOTO", officialWebsite: "https://www.noto-allwhite.se/",
    manufacturerIds: ["habit-factory-sweden"], brandCountry: "Sweden", countryOfOrigin: "Sweden",
    brandCountryBasis: { en: "Swedish tobacco-free pouch brand from Habit Factory in Sweden AB; detailed corporate filing check ongoing.", zh: "瑞典 Habit Factory in Sweden AB 旗下无烟草尼古丁袋品牌，企业登记详情尚待进一步原始核验。" },
    localizedDescription: { en: "Botanical, tea, wood, and spice-inspired slim nicotine pouches (5.6–11.2 mg) from Sweden.", zh: "来自瑞典的风味探索型细长尼古丁袋品牌，分为茶韵、木质与辛香系列（5.6–11.2 毫克）。" },
    sources: [src("noto-retail", "Engu Pouches NOTO listings", "https://engupouches.com/snus/noto-tea-series-bergamia/", "retail-reference")],
    verificationStatus: "pending", lastVerified: syncDate,
  },
  {
    id: "egp", slug: "egp", name: "EGP", officialWebsite: "https://egpouch.com/",
    manufacturerIds: ["egp-china"], brandCountry: "China", countryOfOrigin: "China",
    brandCountryBasis: { en: "egpouch.com corporate pages state EGP is headquartered and manufactured in China.", zh: "EGP 官网企业介绍页明确载明其总部及生产工厂位于中国，据此归属中国。" },
    localizedDescription: { en: "Chinese-manufactured slim nicotine pouches spanning 3 mg, 6 mg, 9 mg, 14 mg, 20 mg, and 50 mg strengths.", zh: "总部及工厂位于中国的细长尼古丁袋品牌，规格横跨 3 至 50 毫克六档强度。" },
    sources: [src("egp-official", "EGP official corporate page", "https://egpouch.com/what-egp/", "official-brand")],
    verificationStatus: "pending", lastVerified: syncDate,
  },
  {
    id: "goteborgs-rape", slug: "goteborgs-rape", name: "Göteborgs Rapé", officialWebsite: "https://www.swedishmatch.se/",
    parentCompany: "Philip Morris International (PMI)", manufacturerIds: ["swedish-match-ab"], brandCountry: "Sweden", countryOfOrigin: "Sweden",
    brandCountryBasis: { en: "Traditional Swedish Match snus brand produced in Sweden.", zh: "Swedish Match 旗下传统瑞典 Snus 品牌，于瑞典本土制造。" },
    localizedDescription: { en: "Classic Swedish Match juniper-and-herb smokeless tobacco snus range including XR Slim White.", zh: "Swedish Match 旗下杜松与草本风味传统瑞典口含烟品牌，含 XR 细长白袋规格。" },
    sources: [src("gr-swedishmatch", "Swedish Match official business page", "https://www.swedishmatch.com/Our-business/", "manufacturer")],
    verificationStatus: "pending", lastVerified: syncDate,
  },
  {
    id: "one", slug: "one", name: "ONE", officialWebsite: "https://www.swedishmatch.se/",
    parentCompany: "Philip Morris International (PMI)", manufacturerIds: ["swedish-match-ab"], brandCountry: "Sweden", countryOfOrigin: "Sweden",
    brandCountryBasis: { en: "Swedish Match portion snus series developed and manufactured in Sweden.", zh: "Swedish Match 在瑞典开发制造的薄袋型传统 Snus 系列品牌。" },
    localizedDescription: { en: "Swedish Match thin-fleece tobacco snus series inspired by classic General and Göteborgs Rapé blends.", zh: "Swedish Match 推出的高风味释出薄袋传统烟草 Snus 品牌。" },
    sources: [src("one-swedishmatch", "Swedish Match official business page", "https://www.swedishmatch.com/Our-business/", "manufacturer")],
    verificationStatus: "pending", lastVerified: syncDate,
  },
  {
    id: "odens", slug: "odens", name: "Oden’s", officialWebsite: "https://swedishsmokeless.com/",
    parentCompany: "Swedish Smokeless Solutions AB", manufacturerIds: ["swedish-smokeless-solutions"], brandCountry: "Sweden", countryOfOrigin: "Sweden",
    brandCountryBasis: { en: "Produced by Swedish Smokeless Solutions AB (formerly GN Tobacco) in Enköping, Sweden.", zh: "由瑞典恩雪平 Swedish Smokeless Solutions AB（原 GN Tobacco）生产制造。" },
    localizedDescription: { en: "Swedish tobacco snus brand produced in Enköping across White Dry, Cold, No. 3, and Original portions.", zh: "瑞典制造的传统烟草型口含烟（Snus）品牌，包含 White Dry、Cold、No. 3 与原味分袋规格。" },
    sources: [src("odens-mfg", "Swedish Smokeless Solutions AB site", "https://swedishsmokeless.com/", "manufacturer")],
    verificationStatus: "pending", lastVerified: syncDate,
  },
  {
    id: "siberia", slug: "siberia", name: "Siberia", officialWebsite: "https://swedishsmokeless.com/",
    parentCompany: "Swedish Smokeless Solutions AB", manufacturerIds: ["swedish-smokeless-solutions"], brandCountry: "Sweden", countryOfOrigin: "Sweden",
    brandCountryBasis: { en: "High-strength Swedish tobacco snus brand produced by Swedish Smokeless Solutions AB (GN Tobacco) in Enköping, Sweden.", zh: "瑞典恩雪平 Swedish Smokeless Solutions AB（原 GN Tobacco）生产的高浓度传统烟草 Snus 品牌。" },
    localizedDescription: { en: "High-strength Swedish tobacco snus and chew bags (24–43 mg per portion) across Red, Black, Blue, and Brown lines.", zh: "瑞典制造的高强度烟草型口含烟品牌，包含 Red、Black、Blue 与 Brown 等 24–43 毫克系列。" },
    sources: [src("siberia-mfg", "Swedish Smokeless Solutions AB site", "https://swedishsmokeless.com/", "manufacturer")],
    verificationStatus: "pending", lastVerified: syncDate,
  },
];

export const storefrontProducts: Product[] = [
  {
    "id": "zimo-wintergreen-8mg",
    "slug": "zimo-wintergreen-8mg",
    "productName": "ZIMO Wintergreen 8 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Wintergreen",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 8,
      "nicotinePerUnit": 8,
      "nicotineStrength": "8 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/wintergreen-8mg-roll-of-5",
    "localizedShortDescription": {
      "en": "8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 8 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-wintergreen-8mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/wintergreen-8mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-wintergreen-6mg",
    "slug": "zimo-wintergreen-6mg",
    "productName": "ZIMO Wintergreen 6 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Wintergreen",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/wintergreen-6mg-roll-of-5",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 6 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-wintergreen-6mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/wintergreen-6mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-wintergreen-3mg",
    "slug": "zimo-wintergreen-3mg",
    "productName": "ZIMO Wintergreen 3 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Wintergreen",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/wintergreen-3mg-roll-of-5",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 3 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-wintergreen-3mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/wintergreen-3mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-raspberry-8mg",
    "slug": "zimo-raspberry-8mg",
    "productName": "ZIMO Raspberry 8 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Raspberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 8,
      "nicotinePerUnit": 8,
      "nicotineStrength": "8 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/raspberry-8mg-roll-of-5",
    "localizedShortDescription": {
      "en": "8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 8 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-raspberry-8mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/raspberry-8mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-raspberry-6mg",
    "slug": "zimo-raspberry-6mg",
    "productName": "ZIMO Raspberry 6 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Raspberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/raspberry-6mg-roll-of-5",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 6 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-raspberry-6mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/raspberry-6mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-raspberry-3mg",
    "slug": "zimo-raspberry-3mg",
    "productName": "ZIMO Raspberry 3 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Raspberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/raspberry-3mg-roll-of-5",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 3 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-raspberry-3mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/raspberry-3mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-original-8mg",
    "slug": "zimo-original-8mg",
    "productName": "ZIMO Original 8 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Original",
      "category": "unflavored"
    },
    "nicotine": {
      "nicotineStrengthMg": 8,
      "nicotinePerUnit": 8,
      "nicotineStrength": "8 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/original-8mg-roll-of-5",
    "localizedShortDescription": {
      "en": "8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 8 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-original-8mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/original-8mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-original-6mg",
    "slug": "zimo-original-6mg",
    "productName": "ZIMO Original 6 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Original",
      "category": "unflavored"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/original-6mg-roll-of-5",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 6 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-original-6mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/original-6mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-original-3mg",
    "slug": "zimo-original-3mg",
    "productName": "ZIMO Original 3 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Original",
      "category": "unflavored"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/original-3mg-roll-of-5",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 3 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-original-3mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/original-3mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-mint-8mg",
    "slug": "zimo-mint-8mg",
    "productName": "ZIMO Mint 8 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 8,
      "nicotinePerUnit": 8,
      "nicotineStrength": "8 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/mint-8mg-roll-of-5",
    "localizedShortDescription": {
      "en": "8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 8 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-mint-8mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/mint-8mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-mint-6mg",
    "slug": "zimo-mint-6mg",
    "productName": "ZIMO Mint 6 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/mint-6mg-roll-of-5",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 6 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-mint-6mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/mint-6mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-mint-3mg",
    "slug": "zimo-mint-3mg",
    "productName": "ZIMO Mint 3 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/mint-3mg-roll-of-5",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 3 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-mint-3mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/mint-3mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-mango-8mg",
    "slug": "zimo-mango-8mg",
    "productName": "ZIMO Mango 8 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mango",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 8,
      "nicotinePerUnit": 8,
      "nicotineStrength": "8 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/mango-8mg-roll-of-5",
    "localizedShortDescription": {
      "en": "8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 8 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-mango-8mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/mango-8mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-mango-6mg",
    "slug": "zimo-mango-6mg",
    "productName": "ZIMO Mango 6 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mango",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/mango-6mg-roll-of-5",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 6 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-mango-6mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/mango-6mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-mango-3mg",
    "slug": "zimo-mango-3mg",
    "productName": "ZIMO Mango 3 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mango",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/mango-3mg-roll-of-5",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 3 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-mango-3mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/mango-3mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-lemon-8mg",
    "slug": "zimo-lemon-8mg",
    "productName": "ZIMO Lemon 8 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Lemon",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 8,
      "nicotinePerUnit": 8,
      "nicotineStrength": "8 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/lemon-8mg-roll-of-5",
    "localizedShortDescription": {
      "en": "8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 8 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-lemon-8mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/lemon-8mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-lemon-6mg",
    "slug": "zimo-lemon-6mg",
    "productName": "ZIMO Lemon 6 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Lemon",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/lemon-6mg-roll-of-5",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 6 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-lemon-6mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/lemon-6mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-lemon-3mg",
    "slug": "zimo-lemon-3mg",
    "productName": "ZIMO Lemon 3 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Lemon",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/lemon-3mg-roll-of-5",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 3 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-lemon-3mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/lemon-3mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-grape-8mg",
    "slug": "zimo-grape-8mg",
    "productName": "ZIMO Grape 8 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 8,
      "nicotinePerUnit": 8,
      "nicotineStrength": "8 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/grape-8mg-roll-of-5",
    "localizedShortDescription": {
      "en": "8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 8 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-grape-8mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/grape-8mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-grape-6mg",
    "slug": "zimo-grape-6mg",
    "productName": "ZIMO Grape 6 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/grape-6mg-roll-of-5",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 6 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-grape-6mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/grape-6mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-grape-3mg",
    "slug": "zimo-grape-3mg",
    "productName": "ZIMO Grape 3 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/grape-3mg-roll-of-5",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 3 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-grape-3mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/grape-3mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-cinnamon-8mg",
    "slug": "zimo-cinnamon-8mg",
    "productName": "ZIMO Cinnamon 8 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cinnamon",
      "category": "spice"
    },
    "nicotine": {
      "nicotineStrengthMg": 8,
      "nicotinePerUnit": 8,
      "nicotineStrength": "8 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/cinnamon-8mg-roll-of-5",
    "localizedShortDescription": {
      "en": "8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 8 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-cinnamon-8mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/cinnamon-8mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-cinnamon-6mg",
    "slug": "zimo-cinnamon-6mg",
    "productName": "ZIMO Cinnamon 6 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cinnamon",
      "category": "spice"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/cinnamon-6mg-roll-of-5",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 6 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-cinnamon-6mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/cinnamon-6mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-cinnamon-3mg",
    "slug": "zimo-cinnamon-3mg",
    "productName": "ZIMO Cinnamon 3 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cinnamon",
      "category": "spice"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/cinnamon-3mg-roll-of-5",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 3 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-cinnamon-3mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/cinnamon-3mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-blueberry-8mg",
    "slug": "zimo-blueberry-8mg",
    "productName": "ZIMO Blueberry 8 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blueberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 8,
      "nicotinePerUnit": 8,
      "nicotineStrength": "8 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/blueberry-8mg-roll-of-5",
    "localizedShortDescription": {
      "en": "8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 8 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-blueberry-8mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/blueberry-8mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-blueberry-6mg",
    "slug": "zimo-blueberry-6mg",
    "productName": "ZIMO Blueberry 6 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blueberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/blueberry-6mg-roll-of-5",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 6 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-blueberry-6mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/blueberry-6mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-blueberry-3mg",
    "slug": "zimo-blueberry-3mg",
    "productName": "ZIMO Blueberry 3 mg",
    "brandId": "zimo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blueberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/blueberry-3mg-roll-of-5",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 3 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-blueberry-3mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/blueberry-3mg-roll-of-5",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-goa-wintergreen-6mg",
    "slug": "zimo-goa-wintergreen-6mg",
    "productName": "GOA x ZIMO Wintergreen 6 mg",
    "brandId": "zimo",
    "series": "GOA x ZIMO",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Wintergreen",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/goa-x-zimo-lemon",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 6 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-goa-wintergreen-6mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/goa-x-zimo-lemon",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zimo-goa-wintergreen-8mg",
    "slug": "zimo-goa-wintergreen-8mg",
    "productName": "GOA x ZIMO Wintergreen 8 mg",
    "brandId": "zimo",
    "series": "GOA x ZIMO",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Wintergreen",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 8,
      "nicotinePerUnit": 8,
      "nicotineStrength": "8 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://zimopouches.com/products/goa-x-zimo-lemon",
    "localizedShortDescription": {
      "en": "8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋 8 毫克尼古丁，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zimo-goa-wintergreen-8mg-official",
        "sourceName": "ZIMO official store",
        "sourceUrl": "https://zimopouches.com/products/goa-x-zimo-lemon",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-berry-vibe-6mg",
    "slug": "zar-airpouch-berry-vibe-6mg",
    "productName": "ZAR AirPouch Berry Vibe 6 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Berry Vibe",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-berry-vibe-6mg",
    "localizedShortDescription": {
      "en": "6 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 6 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-berry-vibe-6mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-berry-vibe-6mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-berry-vibe-16mg",
    "slug": "zar-airpouch-berry-vibe-16mg",
    "productName": "ZAR AirPouch Berry Vibe 16 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Berry Vibe",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 16,
      "nicotinePerUnit": 16,
      "nicotineStrength": "16 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-berry-vibe-16mg",
    "localizedShortDescription": {
      "en": "16 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 16 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-berry-vibe-16mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-berry-vibe-16mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-citrus-3mg",
    "slug": "zar-airpouch-citrus-3mg",
    "productName": "ZAR AirPouch Citrus 3 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Citrus",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-citrus-3mg",
    "localizedShortDescription": {
      "en": "3 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 3 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-citrus-3mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-citrus-3mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-citrus-6mg",
    "slug": "zar-airpouch-citrus-6mg",
    "productName": "ZAR AirPouch Citrus 6 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Citrus",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-citrus-6mg",
    "localizedShortDescription": {
      "en": "6 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 6 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-citrus-6mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-citrus-6mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-citrus-16mg",
    "slug": "zar-airpouch-citrus-16mg",
    "productName": "ZAR AirPouch Citrus 16 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Citrus",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 16,
      "nicotinePerUnit": 16,
      "nicotineStrength": "16 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-citrus-16mg",
    "localizedShortDescription": {
      "en": "16 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 16 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-citrus-16mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-citrus-16mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-citrus-35mg",
    "slug": "zar-airpouch-citrus-35mg",
    "productName": "ZAR AirPouch Citrus 35 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Citrus",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 35,
      "nicotinePerUnit": 35,
      "nicotineStrength": "35 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-citrus-35mg",
    "localizedShortDescription": {
      "en": "35 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 35 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-citrus-35mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-citrus-35mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-cola-3mg",
    "slug": "zar-airpouch-cola-3mg",
    "productName": "ZAR AirPouch Cola 3 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cola",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-cola-3mg",
    "localizedShortDescription": {
      "en": "3 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 3 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-cola-3mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-cola-3mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-cola-6mg",
    "slug": "zar-airpouch-cola-6mg",
    "productName": "ZAR AirPouch Cola 6 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cola",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-cola-6mg",
    "localizedShortDescription": {
      "en": "6 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 6 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-cola-6mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-cola-6mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-cola-9mg",
    "slug": "zar-airpouch-cola-9mg",
    "productName": "ZAR AirPouch Cola 9 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cola",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-cola-9mg",
    "localizedShortDescription": {
      "en": "9 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 9 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-cola-9mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-cola-9mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-cola-16mg",
    "slug": "zar-airpouch-cola-16mg",
    "productName": "ZAR AirPouch Cola 16 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cola",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 16,
      "nicotinePerUnit": 16,
      "nicotineStrength": "16 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-cola-16mg",
    "localizedShortDescription": {
      "en": "16 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 16 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-cola-16mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-cola-16mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-cola-35mg",
    "slug": "zar-airpouch-cola-35mg",
    "productName": "ZAR AirPouch Cola 35 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cola",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 35,
      "nicotinePerUnit": 35,
      "nicotineStrength": "35 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-cola-35mg",
    "localizedShortDescription": {
      "en": "35 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 35 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-cola-35mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-cola-35mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-cola-6mg-40pcs",
    "slug": "zar-airpouch-cola-6mg-40pcs",
    "productName": "ZAR AirPouch Cola 6 mg (40 pieces)",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (40 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cola",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 40,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 4
    },
    "officialWebsite": "https://zarpouch.com/products/superpass-products",
    "localizedShortDescription": {
      "en": "6 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 40 pieces per container.",
      "zh": "每片含尼古丁 6 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 40 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-cola-6mg-40pcs-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/superpass-products",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-fresh-mint-3mg",
    "slug": "zar-airpouch-fresh-mint-3mg",
    "productName": "ZAR AirPouch Fresh Mint 3 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Fresh Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-fresh-mint-3mg",
    "localizedShortDescription": {
      "en": "3 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 3 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-fresh-mint-3mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-fresh-mint-3mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-fresh-mint-6mg",
    "slug": "zar-airpouch-fresh-mint-6mg",
    "productName": "ZAR AirPouch Fresh Mint 6 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Fresh Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-fresh-mint-6mg",
    "localizedShortDescription": {
      "en": "6 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 6 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-fresh-mint-6mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-fresh-mint-6mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-fresh-mint-9mg",
    "slug": "zar-airpouch-fresh-mint-9mg",
    "productName": "ZAR AirPouch Fresh Mint 9 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Fresh Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-fresh-mint-9mg",
    "localizedShortDescription": {
      "en": "9 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 9 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-fresh-mint-9mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-fresh-mint-9mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-fresh-mint-16mg",
    "slug": "zar-airpouch-fresh-mint-16mg",
    "productName": "ZAR AirPouch Fresh Mint 16 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Fresh Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 16,
      "nicotinePerUnit": 16,
      "nicotineStrength": "16 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-fresh-mint-16mg",
    "localizedShortDescription": {
      "en": "16 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 16 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-fresh-mint-16mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-fresh-mint-16mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-fresh-mint-35mg",
    "slug": "zar-airpouch-fresh-mint-35mg",
    "productName": "ZAR AirPouch Fresh Mint 35 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Fresh Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 35,
      "nicotinePerUnit": 35,
      "nicotineStrength": "35 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-fresh-mint-35mg",
    "localizedShortDescription": {
      "en": "35 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 35 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-fresh-mint-35mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-fresh-mint-35mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-fresh-mint-6mg-40pcs",
    "slug": "zar-airpouch-fresh-mint-6mg-40pcs",
    "productName": "ZAR AirPouch Fresh Mint 6 mg (40 pieces)",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (40 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Fresh Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 40,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 4
    },
    "officialWebsite": "https://zarpouch.com/products/superpass-products",
    "localizedShortDescription": {
      "en": "6 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 40 pieces per container.",
      "zh": "每片含尼古丁 6 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 40 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-fresh-mint-6mg-40pcs-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/superpass-products",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-fresh-mint-16mg-40pcs",
    "slug": "zar-airpouch-fresh-mint-16mg-40pcs",
    "productName": "ZAR AirPouch Fresh Mint 16 mg (40 pieces)",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (40 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Fresh Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 16,
      "nicotinePerUnit": 16,
      "nicotineStrength": "16 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 40,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 4
    },
    "officialWebsite": "https://zarpouch.com/products/superpass-products",
    "localizedShortDescription": {
      "en": "16 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 40 pieces per container.",
      "zh": "每片含尼古丁 16 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 40 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-fresh-mint-16mg-40pcs-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/superpass-products",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-grape-splash-6mg",
    "slug": "zar-airpouch-grape-splash-6mg",
    "productName": "ZAR AirPouch Grape Splash 6 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape Splash",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-grape-splash-6mg",
    "localizedShortDescription": {
      "en": "6 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 6 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-grape-splash-6mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-grape-splash-6mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-grape-splash-16mg",
    "slug": "zar-airpouch-grape-splash-16mg",
    "productName": "ZAR AirPouch Grape Splash 16 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape Splash",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 16,
      "nicotinePerUnit": 16,
      "nicotineStrength": "16 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-grape-splash-16mg",
    "localizedShortDescription": {
      "en": "16 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 16 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-grape-splash-16mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-grape-splash-16mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-lemon-crush-3mg",
    "slug": "zar-airpouch-lemon-crush-3mg",
    "productName": "ZAR AirPouch Lemon Crush 3 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Lemon Crush",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-lemon-crush-3mg",
    "localizedShortDescription": {
      "en": "3 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 3 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-lemon-crush-3mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-lemon-crush-3mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-lemon-crush-6mg",
    "slug": "zar-airpouch-lemon-crush-6mg",
    "productName": "ZAR AirPouch Lemon Crush 6 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Lemon Crush",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-lemon-crush-6mg",
    "localizedShortDescription": {
      "en": "6 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 6 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-lemon-crush-6mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-lemon-crush-6mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-lemon-crush-16mg",
    "slug": "zar-airpouch-lemon-crush-16mg",
    "productName": "ZAR AirPouch Lemon Crush 16 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Lemon Crush",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 16,
      "nicotinePerUnit": 16,
      "nicotineStrength": "16 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-lemon-crush-16mg",
    "localizedShortDescription": {
      "en": "16 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 16 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-lemon-crush-16mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-lemon-crush-16mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-lemon-crush-35mg",
    "slug": "zar-airpouch-lemon-crush-35mg",
    "productName": "ZAR AirPouch Lemon Crush 35 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Lemon Crush",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 35,
      "nicotinePerUnit": 35,
      "nicotineStrength": "35 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-lemon-crush-35mg",
    "localizedShortDescription": {
      "en": "35 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 35 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-lemon-crush-35mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-lemon-crush-35mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-spearmint-fresh-3mg",
    "slug": "zar-airpouch-spearmint-fresh-3mg",
    "productName": "ZAR AirPouch Spearmint Fresh 3 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Spearmint Fresh",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-spearmint-fresh-3mg",
    "localizedShortDescription": {
      "en": "3 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 3 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-spearmint-fresh-3mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-spearmint-fresh-3mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-spearmint-fresh-6mg",
    "slug": "zar-airpouch-spearmint-fresh-6mg",
    "productName": "ZAR AirPouch Spearmint Fresh 6 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Spearmint Fresh",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-spearmint-fresh-6mg",
    "localizedShortDescription": {
      "en": "6 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 6 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-spearmint-fresh-6mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-spearmint-fresh-6mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-spearmint-fresh-16mg",
    "slug": "zar-airpouch-spearmint-fresh-16mg",
    "productName": "ZAR AirPouch Spearmint Fresh 16 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Spearmint Fresh",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 16,
      "nicotinePerUnit": 16,
      "nicotineStrength": "16 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-spearmint-fresh-16mg",
    "localizedShortDescription": {
      "en": "16 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 16 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-spearmint-fresh-16mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-spearmint-fresh-16mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-strawberry-lush-3mg",
    "slug": "zar-airpouch-strawberry-lush-3mg",
    "productName": "ZAR AirPouch Strawberry Lush 3 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Strawberry Lush",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-strawberry-lush-3mg",
    "localizedShortDescription": {
      "en": "3 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 3 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-strawberry-lush-3mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-strawberry-lush-3mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-strawberry-lush-6mg",
    "slug": "zar-airpouch-strawberry-lush-6mg",
    "productName": "ZAR AirPouch Strawberry Lush 6 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Strawberry Lush",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-strawberry-lush-6mg",
    "localizedShortDescription": {
      "en": "6 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 6 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-strawberry-lush-6mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-strawberry-lush-6mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-strawberry-lush-16mg",
    "slug": "zar-airpouch-strawberry-lush-16mg",
    "productName": "ZAR AirPouch Strawberry Lush 16 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Strawberry Lush",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 16,
      "nicotinePerUnit": 16,
      "nicotineStrength": "16 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-strawberry-lush-16mg",
    "localizedShortDescription": {
      "en": "16 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 16 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-strawberry-lush-16mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-strawberry-lush-16mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-strawberry-lush-35mg",
    "slug": "zar-airpouch-strawberry-lush-35mg",
    "productName": "ZAR AirPouch Strawberry Lush 35 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Strawberry Lush",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 35,
      "nicotinePerUnit": 35,
      "nicotineStrength": "35 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-strawberry-lush-35mg",
    "localizedShortDescription": {
      "en": "35 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 35 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-strawberry-lush-35mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-strawberry-lush-35mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-strawberry-lush-16mg-40pcs",
    "slug": "zar-airpouch-strawberry-lush-16mg-40pcs",
    "productName": "ZAR AirPouch Strawberry Lush 16 mg (40 pieces)",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (40 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Strawberry Lush",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 16,
      "nicotinePerUnit": 16,
      "nicotineStrength": "16 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 40,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 4
    },
    "officialWebsite": "https://zarpouch.com/products/superpass-products",
    "localizedShortDescription": {
      "en": "16 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 40 pieces per container.",
      "zh": "每片含尼古丁 16 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 40 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-strawberry-lush-16mg-40pcs-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/superpass-products",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-taxes-bbq-6mg",
    "slug": "zar-airpouch-taxes-bbq-6mg",
    "productName": "ZAR AirPouch Taxes BBQ 6 mg",
    "historicalNames": [
      "ZAR Texas BBQ 6 mg"
    ],
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Taxes BBQ",
      "category": "spice"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/superpass-products",
    "localizedShortDescription": {
      "en": "6 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 6 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-taxes-bbq-6mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/superpass-products",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-watermelon-3mg",
    "slug": "zar-airpouch-watermelon-3mg",
    "productName": "ZAR AirPouch Watermelon 3 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Watermelon",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-watermelon-3mg",
    "localizedShortDescription": {
      "en": "3 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 3 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-watermelon-3mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-watermelon-3mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-watermelon-6mg",
    "slug": "zar-airpouch-watermelon-6mg",
    "productName": "ZAR AirPouch Watermelon 6 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Watermelon",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-watermelon-6mg",
    "localizedShortDescription": {
      "en": "6 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 6 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-watermelon-6mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-watermelon-6mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-watermelon-9mg",
    "slug": "zar-airpouch-watermelon-9mg",
    "productName": "ZAR AirPouch Watermelon 9 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Watermelon",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-watermelon-9mg",
    "localizedShortDescription": {
      "en": "9 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 9 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-watermelon-9mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-watermelon-9mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-watermelon-16mg",
    "slug": "zar-airpouch-watermelon-16mg",
    "productName": "ZAR AirPouch Watermelon 16 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Watermelon",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 16,
      "nicotinePerUnit": 16,
      "nicotineStrength": "16 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-watermelon-16mg",
    "localizedShortDescription": {
      "en": "16 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 16 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-watermelon-16mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-watermelon-16mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-watermelon-35mg",
    "slug": "zar-airpouch-watermelon-35mg",
    "productName": "ZAR AirPouch Watermelon 35 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Watermelon",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 35,
      "nicotinePerUnit": 35,
      "nicotineStrength": "35 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-watermelon-35mg",
    "localizedShortDescription": {
      "en": "35 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 35 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-watermelon-35mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-watermelon-35mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-wintergreen-bright-3mg",
    "slug": "zar-airpouch-wintergreen-bright-3mg",
    "productName": "ZAR AirPouch Wintergreen Bright 3 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Wintergreen Bright",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-wintergreen-bright-3mg",
    "localizedShortDescription": {
      "en": "3 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 3 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-wintergreen-bright-3mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-wintergreen-bright-3mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-wintergreen-bright-6mg",
    "slug": "zar-airpouch-wintergreen-bright-6mg",
    "productName": "ZAR AirPouch Wintergreen Bright 6 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Wintergreen Bright",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-wintergreen-bright-6mg",
    "localizedShortDescription": {
      "en": "6 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 6 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-wintergreen-bright-6mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-wintergreen-bright-6mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zar-airpouch-wintergreen-bright-16mg",
    "slug": "zar-airpouch-wintergreen-bright-16mg",
    "productName": "ZAR AirPouch Wintergreen Bright 16 mg",
    "brandId": "zar",
    "series": "AirPouch",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "DuraPress ultra-thin oral film / AirPouch",
    "physicalFormDetails": {
      "shape": "sheet",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Thin rectangular tin (20 pieces)"
    },
    "markets": [
      "united-states"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Wintergreen Bright",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 16,
      "nicotinePerUnit": 16,
      "nicotineStrength": "16 mg per piece"
    },
    "deliveryRoute": [
      "gingival",
      "buccal",
      "oral-mucosal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 20,
      "filmWeightMg": 100,
      "unitWeightMg": 100,
      "netWeightG": 2
    },
    "officialWebsite": "https://zarpouch.com/products/zar-wintergreen-bright-16mg",
    "localizedShortDescription": {
      "en": "16 mg nicotine per DuraPress ultra-thin (< 1 mm, 0.1 g) film; 20 pieces per container.",
      "zh": "每片含尼古丁 16 毫克，DuraPress 超薄压制膜（< 1 mm，0.1 g/片）；每盒 20 片。"
    },
    "sources": [
      {
        "id": "zar-airpouch-wintergreen-bright-16mg-official",
        "sourceName": "ZAR official store",
        "sourceUrl": "https://zarpouch.com/products/zar-wintergreen-bright-16mg",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "baron-classic",
    "slug": "baron-classic",
    "productName": "Baron Classic",
    "brandId": "baron",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Classic",
      "category": "tobacco flavor"
    },
    "nicotine": {
      "nicotineStrengthMg": 50,
      "nicotinePerUnit": 50,
      "nicotinePerGram": 77,
      "nicotineStrength": "50 mg per pouch (77 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "50 mg nicotine per slim pouch (77 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 50 毫克（77 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "baron-classic-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "baron-classic-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/baron-classic/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "baron-fruit-cocktail",
    "slug": "baron-fruit-cocktail",
    "productName": "Baron Fruit Cocktail",
    "brandId": "baron",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Fruit Cocktail",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 50,
      "nicotinePerUnit": 50,
      "nicotinePerGram": 77,
      "nicotineStrength": "50 mg per pouch (77 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "50 mg nicotine per slim pouch (77 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 50 毫克（77 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "baron-fruit-cocktail-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "baron-fruit-cocktail-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/baron-fruit-cocktail/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "baron-wintergreen",
    "slug": "baron-wintergreen",
    "productName": "Baron Wintergreen",
    "brandId": "baron",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Wintergreen",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 50,
      "nicotinePerUnit": 50,
      "nicotinePerGram": 77,
      "nicotineStrength": "50 mg per pouch (77 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "50 mg nicotine per slim pouch (77 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 50 毫克（77 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "baron-wintergreen-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "baron-wintergreen-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/baron-wintergreen/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "clew-blueberry-20mg",
    "slug": "clew-blueberry-20mg",
    "productName": "CLEW Blueberry 20 mg",
    "brandId": "clew",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blueberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 20,
      "nicotinePerUnit": 20,
      "nicotineStrength": "20 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "localizedShortDescription": {
      "en": "20 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 20 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "clew-blueberry-20mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/clew-blueberry-20mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "clew-cool-mint-20mg",
    "slug": "clew-cool-mint-20mg",
    "productName": "CLEW Cool Mint 20 mg",
    "brandId": "clew",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cool Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 20,
      "nicotinePerUnit": 20,
      "nicotineStrength": "20 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "localizedShortDescription": {
      "en": "20 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 20 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "clew-cool-mint-20mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/clew-cool-mint-20mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "clew-menthol-20mg",
    "slug": "clew-menthol-20mg",
    "productName": "CLEW Menthol 20 mg",
    "brandId": "clew",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Menthol",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 20,
      "nicotinePerUnit": 20,
      "nicotineStrength": "20 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "localizedShortDescription": {
      "en": "20 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 20 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "clew-menthol-20mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/clew-menthol-20mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "clew-spearmint-20mg",
    "slug": "clew-spearmint-20mg",
    "productName": "CLEW Spearmint 20 mg",
    "brandId": "clew",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Spearmint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 20,
      "nicotinePerUnit": 20,
      "nicotineStrength": "20 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "localizedShortDescription": {
      "en": "20 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 20 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "clew-spearmint-20mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/clew-spearmint-20mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "clew-watermelon-20mg",
    "slug": "clew-watermelon-20mg",
    "productName": "CLEW Watermelon 20 mg",
    "brandId": "clew",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Watermelon",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 20,
      "nicotinePerUnit": 20,
      "nicotineStrength": "20 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "localizedShortDescription": {
      "en": "20 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 20 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "clew-watermelon-20mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/clew-watermelon-20mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-black-banana-hit",
    "slug": "cuba-black-banana-hit",
    "productName": "CUBA Black Banana Hit",
    "brandId": "cuba",
    "series": "Black",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Banana Hit",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 43,
      "nicotinePerUnit": 43,
      "nicotinePerGram": 66,
      "nicotineStrength": "43 mg per pouch (66 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "43 mg nicotine per slim pouch (66 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 43 毫克（66 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-black-banana-hit-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-black-banana-hit-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-black-banana-hit/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-black-coca-leaf",
    "slug": "cuba-black-coca-leaf",
    "productName": "CUBA Black Coca Leaf",
    "brandId": "cuba",
    "series": "Black",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Coca Leaf",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 50,
      "nicotinePerUnit": 50,
      "nicotinePerGram": 77,
      "nicotineStrength": "50 mg per pouch (77 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "50 mg nicotine per slim pouch (77 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 50 毫克（77 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-black-coca-leaf-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-black-coca-leaf-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-black-coca-leaf/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-black-cola",
    "slug": "cuba-black-cola",
    "productName": "CUBA Black Cola",
    "brandId": "cuba",
    "series": "Black",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cola",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 43,
      "nicotinePerUnit": 43,
      "nicotinePerGram": 66,
      "nicotineStrength": "43 mg per pouch (66 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "43 mg nicotine per slim pouch (66 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 43 毫克（66 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-black-cola-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-black-cola-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-black-cola/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-black-cold-dry",
    "slug": "cuba-black-cold-dry",
    "productName": "CUBA Black Cold Dry",
    "brandId": "cuba",
    "series": "Black",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cold Dry",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 43,
      "nicotinePerUnit": 43,
      "nicotinePerGram": 66,
      "nicotineStrength": "43 mg per pouch (66 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "43 mg nicotine per slim pouch (66 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 43 毫克（66 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-black-cold-dry-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-black-cold-dry-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-black-cold-dry/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-black-double-fresh",
    "slug": "cuba-black-double-fresh",
    "productName": "CUBA Black Double Fresh",
    "brandId": "cuba",
    "series": "Black",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Double Fresh",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 43,
      "nicotinePerUnit": 43,
      "nicotinePerGram": 66,
      "nicotineStrength": "43 mg per pouch (66 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "43 mg nicotine per slim pouch (66 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 43 毫克（66 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-black-double-fresh-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-black-double-fresh-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-black-double-fresh/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-black-grape",
    "slug": "cuba-black-grape",
    "productName": "CUBA Black Grape",
    "brandId": "cuba",
    "series": "Black",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 43,
      "nicotinePerUnit": 43,
      "nicotinePerGram": 66,
      "nicotineStrength": "43 mg per pouch (66 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "43 mg nicotine per slim pouch (66 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 43 毫克（66 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-black-grape-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-black-grape-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-black-grape/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-black-ice-spearmint",
    "slug": "cuba-black-ice-spearmint",
    "productName": "CUBA Black Ice Spearmint",
    "brandId": "cuba",
    "series": "Black",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Ice Spearmint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 43,
      "nicotinePerUnit": 43,
      "nicotinePerGram": 66,
      "nicotineStrength": "43 mg per pouch (66 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "43 mg nicotine per slim pouch (66 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 43 毫克（66 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-black-ice-spearmint-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-black-ice-spearmint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-black-ice-spearmint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-black-mango",
    "slug": "cuba-black-mango",
    "productName": "CUBA Black Mango",
    "brandId": "cuba",
    "series": "Black",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mango",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 43,
      "nicotinePerUnit": 43,
      "nicotinePerGram": 66,
      "nicotineStrength": "43 mg per pouch (66 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "43 mg nicotine per slim pouch (66 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 43 毫克（66 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-black-mango-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-black-mango-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-black-mango/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-black-peach",
    "slug": "cuba-black-peach",
    "productName": "CUBA Black Peach",
    "brandId": "cuba",
    "series": "Black",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Peach",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 43,
      "nicotinePerUnit": 43,
      "nicotinePerGram": 66,
      "nicotineStrength": "43 mg per pouch (66 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "43 mg nicotine per slim pouch (66 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 43 毫克（66 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-black-peach-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-black-peach-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-black-peach/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-black-watermelon",
    "slug": "cuba-black-watermelon",
    "productName": "CUBA Black Watermelon",
    "brandId": "cuba",
    "series": "Black",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Watermelon",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 43,
      "nicotinePerUnit": 43,
      "nicotinePerGram": 66,
      "nicotineStrength": "43 mg per pouch (66 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "43 mg nicotine per slim pouch (66 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 43 毫克（66 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-black-watermelon-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-black-watermelon-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-black-watermelon/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-ninja-ice-cool",
    "slug": "cuba-ninja-ice-cool",
    "productName": "CUBA Ninja Ice Cool",
    "brandId": "cuba",
    "series": "Ninja",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Ice Cool",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 15.6,
      "nicotinePerUnit": 15.6,
      "nicotinePerGram": 30,
      "nicotineStrength": "15.6 mg per pouch (30 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 25,
      "portionWeightMg": 520,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "15.6 mg nicotine per slim pouch (30 mg/g); 25 pouches per can.",
      "zh": "每袋含尼古丁 15.6 毫克（30 mg/g），细长型；每罐 25 袋。"
    },
    "sources": [
      {
        "id": "cuba-ninja-ice-cool-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-ninja-ice-cool-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-ninja-ice-cool/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-ninja-mint-fresh",
    "slug": "cuba-ninja-mint-fresh",
    "productName": "CUBA Ninja Mint Fresh",
    "brandId": "cuba",
    "series": "Ninja",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mint Fresh",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 15.6,
      "nicotinePerUnit": 15.6,
      "nicotinePerGram": 30,
      "nicotineStrength": "15.6 mg per pouch (30 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 25,
      "portionWeightMg": 520,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "15.6 mg nicotine per slim pouch (30 mg/g); 25 pouches per can.",
      "zh": "每袋含尼古丁 15.6 毫克（30 mg/g），细长型；每罐 25 袋。"
    },
    "sources": [
      {
        "id": "cuba-ninja-mint-fresh-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-ninja-mint-fresh-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-ninja-mint-fresh/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-ninja-orange",
    "slug": "cuba-ninja-orange",
    "productName": "CUBA Ninja Orange",
    "brandId": "cuba",
    "series": "Ninja",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Orange",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 15.6,
      "nicotinePerUnit": 15.6,
      "nicotinePerGram": 30,
      "nicotineStrength": "15.6 mg per pouch (30 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 25,
      "portionWeightMg": 520,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "15.6 mg nicotine per slim pouch (30 mg/g); 25 pouches per can.",
      "zh": "每袋含尼古丁 15.6 毫克（30 mg/g），细长型；每罐 25 袋。"
    },
    "sources": [
      {
        "id": "cuba-ninja-orange-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-ninja-orange-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-ninja-orange/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-ninja-pinacolada",
    "slug": "cuba-ninja-pinacolada",
    "productName": "CUBA Ninja Pinacolada",
    "brandId": "cuba",
    "series": "Ninja",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Pinacolada",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 15.6,
      "nicotinePerUnit": 15.6,
      "nicotinePerGram": 30,
      "nicotineStrength": "15.6 mg per pouch (30 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 25,
      "portionWeightMg": 520,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "15.6 mg nicotine per slim pouch (30 mg/g); 25 pouches per can.",
      "zh": "每袋含尼古丁 15.6 毫克（30 mg/g），细长型；每罐 25 袋。"
    },
    "sources": [
      {
        "id": "cuba-ninja-pinacolada-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-ninja-pinacolada-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-ninja-pinacolada/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-white-banana-hit",
    "slug": "cuba-white-banana-hit",
    "productName": "CUBA White Banana Hit",
    "brandId": "cuba",
    "series": "White",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Banana Hit",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 10.4,
      "nicotinePerUnit": 10.4,
      "nicotinePerGram": 16,
      "nicotineStrength": "10.4 mg per pouch (16 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "10.4 mg nicotine per slim pouch (16 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 10.4 毫克（16 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-white-banana-hit-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-white-banana-hit-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-white-banana-hit/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-white-cherry",
    "slug": "cuba-white-cherry",
    "productName": "CUBA White Cherry",
    "brandId": "cuba",
    "series": "White",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cherry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 10.4,
      "nicotinePerUnit": 10.4,
      "nicotinePerGram": 16,
      "nicotineStrength": "10.4 mg per pouch (16 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "10.4 mg nicotine per slim pouch (16 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 10.4 毫克（16 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-white-cherry-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-white-cherry-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-white-cherry/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-white-cold-dry",
    "slug": "cuba-white-cold-dry",
    "productName": "CUBA White Cold Dry",
    "brandId": "cuba",
    "series": "White",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cold Dry",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 10.4,
      "nicotinePerUnit": 10.4,
      "nicotinePerGram": 16,
      "nicotineStrength": "10.4 mg per pouch (16 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "10.4 mg nicotine per slim pouch (16 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 10.4 毫克（16 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-white-cold-dry-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-white-cold-dry-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-white-cold-dry/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-white-double-fresh",
    "slug": "cuba-white-double-fresh",
    "productName": "CUBA White Double Fresh",
    "brandId": "cuba",
    "series": "White",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Double Fresh",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 10.4,
      "nicotinePerUnit": 10.4,
      "nicotinePerGram": 16,
      "nicotineStrength": "10.4 mg per pouch (16 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "10.4 mg nicotine per slim pouch (16 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 10.4 毫克（16 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-white-double-fresh-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-white-double-fresh-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-white-double-fresh/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-white-ice-spearmint",
    "slug": "cuba-white-ice-spearmint",
    "productName": "CUBA White Ice Spearmint",
    "brandId": "cuba",
    "series": "White",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Ice Spearmint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 10.4,
      "nicotinePerUnit": 10.4,
      "nicotinePerGram": 16,
      "nicotineStrength": "10.4 mg per pouch (16 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "10.4 mg nicotine per slim pouch (16 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 10.4 毫克（16 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-white-ice-spearmint-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-white-ice-spearmint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-white-ice-spearmint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-white-mango",
    "slug": "cuba-white-mango",
    "productName": "CUBA White Mango",
    "brandId": "cuba",
    "series": "White",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mango",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 10.4,
      "nicotinePerUnit": 10.4,
      "nicotinePerGram": 16,
      "nicotineStrength": "10.4 mg per pouch (16 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "10.4 mg nicotine per slim pouch (16 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 10.4 毫克（16 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-white-mango-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-white-mango-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-white-mango/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "cuba-white-watermelon",
    "slug": "cuba-white-watermelon",
    "productName": "CUBA White Watermelon",
    "brandId": "cuba",
    "series": "White",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Watermelon",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 10.4,
      "nicotinePerUnit": 10.4,
      "nicotinePerGram": 16,
      "nicotineStrength": "10.4 mg per pouch (16 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 650,
      "netWeightG": 13,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://nicotobacco.eu/shop/",
    "localizedShortDescription": {
      "en": "10.4 mg nicotine per slim pouch (16 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 10.4 毫克（16 mg/g），细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "cuba-white-watermelon-mfg",
        "sourceName": "Nicotobacco official shop (Nikotabako Sp. z o.o.)",
        "sourceUrl": "https://nicotobacco.eu/shop/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "cuba-white-watermelon-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/cuba-white-watermelon/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-14mg-blueberry",
    "slug": "egp-slim-14mg-blueberry",
    "productName": "EGP Slim 14 mg Blueberry",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blueberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 14,
      "nicotinePerUnit": 14,
      "nicotineStrength": "14 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "14 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 14 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-14mg-blueberry-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-14mg-blueberry/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-14mg-blueberry-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-14mg-citrus-chill",
    "slug": "egp-slim-14mg-citrus-chill",
    "productName": "EGP Slim 14 mg Citrus Chill",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Citrus Chill",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 14,
      "nicotinePerUnit": 14,
      "nicotineStrength": "14 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "14 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 14 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-14mg-citrus-chill-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-14mg-citrus-chill/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-14mg-citrus-chill-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-14mg-grape",
    "slug": "egp-slim-14mg-grape",
    "productName": "EGP Slim 14 mg Grape",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 14,
      "nicotinePerUnit": 14,
      "nicotineStrength": "14 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "14 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 14 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-14mg-grape-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-14mg-grape/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-14mg-grape-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-14mg-ice-mint",
    "slug": "egp-slim-14mg-ice-mint",
    "productName": "EGP Slim 14 mg Ice Mint",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Ice Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 14,
      "nicotinePerUnit": 14,
      "nicotineStrength": "14 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "14 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 14 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-14mg-ice-mint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-14mg-ice-mint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-14mg-ice-mint-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-14mg-mango",
    "slug": "egp-slim-14mg-mango",
    "productName": "EGP Slim 14 mg Mango",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mango",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 14,
      "nicotinePerUnit": 14,
      "nicotineStrength": "14 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "14 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 14 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-14mg-mango-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-14mg-mango/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-14mg-mango-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-14mg-spearmint",
    "slug": "egp-slim-14mg-spearmint",
    "productName": "EGP Slim 14 mg Spearmint",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Spearmint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 14,
      "nicotinePerUnit": 14,
      "nicotineStrength": "14 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "14 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 14 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-14mg-spearmint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-14mg-spearmint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-14mg-spearmint-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-14mg-watermelon",
    "slug": "egp-slim-14mg-watermelon",
    "productName": "EGP Slim 14 mg Watermelon",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Watermelon",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 14,
      "nicotinePerUnit": 14,
      "nicotineStrength": "14 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "14 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 14 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-14mg-watermelon-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-14mg-watermelon/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-14mg-watermelon-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-20mg-blueberry",
    "slug": "egp-slim-20mg-blueberry",
    "productName": "EGP Slim 20 mg Blueberry",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blueberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 20,
      "nicotinePerUnit": 20,
      "nicotineStrength": "20 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "20 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 20 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-20mg-blueberry-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-20mg-blueberry/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-20mg-blueberry-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-20mg-grape",
    "slug": "egp-slim-20mg-grape",
    "productName": "EGP Slim 20 mg Grape",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 20,
      "nicotinePerUnit": 20,
      "nicotineStrength": "20 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "20 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 20 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-20mg-grape-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-20mg-grape/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-20mg-grape-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-20mg-ice-mint",
    "slug": "egp-slim-20mg-ice-mint",
    "productName": "EGP Slim 20 mg Ice Mint",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Ice Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 20,
      "nicotinePerUnit": 20,
      "nicotineStrength": "20 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "20 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 20 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-20mg-ice-mint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-20mg-ice-mint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-20mg-ice-mint-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-20mg-watermelon",
    "slug": "egp-slim-20mg-watermelon",
    "productName": "EGP Slim 20 mg Watermelon",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Watermelon",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 20,
      "nicotinePerUnit": 20,
      "nicotineStrength": "20 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "20 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 20 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-20mg-watermelon-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-20mg-watermelon/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-20mg-watermelon-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-3mg-blueberry",
    "slug": "egp-slim-3mg-blueberry",
    "productName": "EGP Slim 3 mg Blueberry",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blueberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 3 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-3mg-blueberry-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-3mg-blueberry/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-3mg-blueberry-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-3mg-chill",
    "slug": "egp-slim-3mg-chill",
    "productName": "EGP Slim 3 mg Chill",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Chill",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 3 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-3mg-chill-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-3mg-chill/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-3mg-chill-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-3mg-grape",
    "slug": "egp-slim-3mg-grape",
    "productName": "EGP Slim 3 mg Grape",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 3 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-3mg-grape-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-3mg-grape/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-3mg-grape-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-3mg-ice-mint",
    "slug": "egp-slim-3mg-ice-mint",
    "productName": "EGP Slim 3 mg Ice Mint",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Ice Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 3 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-3mg-ice-mint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-3mg-ice-mint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-3mg-ice-mint-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-3mg-mango",
    "slug": "egp-slim-3mg-mango",
    "productName": "EGP Slim 3 mg Mango",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mango",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 3 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-3mg-mango-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-3mg-mango/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-3mg-mango-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-3mg-original-caramel",
    "slug": "egp-slim-3mg-original-caramel",
    "productName": "EGP Slim 3 mg Original (Caramel)",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Original (Caramel)",
      "category": "coffee"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 3 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-3mg-original-caramel-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-3mg-original-caramel/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-3mg-original-caramel-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-3mg-smooth",
    "slug": "egp-slim-3mg-smooth",
    "productName": "EGP Slim 3 mg Smooth",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Smooth",
      "category": "unflavored"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 3 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-3mg-smooth-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-3mg-smooth/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-3mg-smooth-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-3mg-spearmint",
    "slug": "egp-slim-3mg-spearmint",
    "productName": "EGP Slim 3 mg Spearmint",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Spearmint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 3 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-3mg-spearmint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-3mg-spearmint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-3mg-spearmint-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-3mg-watermelon",
    "slug": "egp-slim-3mg-watermelon",
    "productName": "EGP Slim 3 mg Watermelon",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Watermelon",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 3 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-3mg-watermelon-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-3mg-watermelon/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-3mg-watermelon-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-3mg-wintergreen",
    "slug": "egp-slim-3mg-wintergreen",
    "productName": "EGP Slim 3 mg Wintergreen",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Wintergreen",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "3 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 3 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-3mg-wintergreen-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-3mg-wintergreen/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-3mg-wintergreen-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-50mg-blueberry",
    "slug": "egp-slim-50mg-blueberry",
    "productName": "EGP Slim 50 mg Blueberry",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blueberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 50,
      "nicotinePerUnit": 50,
      "nicotineStrength": "50 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "50 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 50 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-50mg-blueberry-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-50mg-blueberry/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-50mg-blueberry-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-50mg-grape",
    "slug": "egp-slim-50mg-grape",
    "productName": "EGP Slim 50 mg Grape",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 50,
      "nicotinePerUnit": 50,
      "nicotineStrength": "50 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "50 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 50 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-50mg-grape-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-50mg-grape/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-50mg-grape-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-50mg-ice-mint",
    "slug": "egp-slim-50mg-ice-mint",
    "productName": "EGP Slim 50 mg Ice Mint",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Ice Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 50,
      "nicotinePerUnit": 50,
      "nicotineStrength": "50 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "50 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 50 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-50mg-ice-mint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-50mg-ice-mint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-50mg-ice-mint-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-50mg-mango",
    "slug": "egp-slim-50mg-mango",
    "productName": "EGP Slim 50 mg Mango",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mango",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 50,
      "nicotinePerUnit": 50,
      "nicotineStrength": "50 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "50 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 50 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-50mg-mango-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-50mg-mango/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-50mg-mango-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-50mg-spearmint",
    "slug": "egp-slim-50mg-spearmint",
    "productName": "EGP Slim 50 mg Spearmint",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Spearmint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 50,
      "nicotinePerUnit": 50,
      "nicotineStrength": "50 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "50 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 50 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-50mg-spearmint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-50mg-spearmint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-50mg-spearmint-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-6mg-blueberry",
    "slug": "egp-slim-6mg-blueberry",
    "productName": "EGP Slim 6 mg Blueberry",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blueberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-6mg-blueberry-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-6mg-blueberry/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-6mg-blueberry-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-6mg-chill",
    "slug": "egp-slim-6mg-chill",
    "productName": "EGP Slim 6 mg Chill",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Chill",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-6mg-chill-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-6mg-chill/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-6mg-chill-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-6mg-cola",
    "slug": "egp-slim-6mg-cola",
    "productName": "EGP Slim 6 mg Cola",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cola",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-6mg-cola-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-6mg-cola/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-6mg-cola-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-6mg-grape",
    "slug": "egp-slim-6mg-grape",
    "productName": "EGP Slim 6 mg Grape",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-6mg-grape-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-6mg-grape/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-6mg-grape-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-6mg-ice-mint",
    "slug": "egp-slim-6mg-ice-mint",
    "productName": "EGP Slim 6 mg Ice Mint",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Ice Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-6mg-ice-mint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-6mg-ice-mint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-6mg-ice-mint-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-6mg-mango",
    "slug": "egp-slim-6mg-mango",
    "productName": "EGP Slim 6 mg Mango",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mango",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-6mg-mango-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-6mg-mango/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-6mg-mango-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-6mg-original-caramel",
    "slug": "egp-slim-6mg-original-caramel",
    "productName": "EGP Slim 6 mg Original (Caramel)",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Original (Caramel)",
      "category": "coffee"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-6mg-original-caramel-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-6mg-original-caramel/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-6mg-original-caramel-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-6mg-smooth",
    "slug": "egp-slim-6mg-smooth",
    "productName": "EGP Slim 6 mg Smooth",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Smooth",
      "category": "unflavored"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-6mg-smooth-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-6mg-smooth/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-6mg-smooth-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-6mg-spearmint",
    "slug": "egp-slim-6mg-spearmint",
    "productName": "EGP Slim 6 mg Spearmint",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Spearmint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-6mg-spearmint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-6mg-spearmint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-6mg-spearmint-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-6mg-watermelon",
    "slug": "egp-slim-6mg-watermelon",
    "productName": "EGP Slim 6 mg Watermelon",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Watermelon",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-6mg-watermelon-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-6mg-watermelon/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-6mg-watermelon-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-6mg-wintergreen",
    "slug": "egp-slim-6mg-wintergreen",
    "productName": "EGP Slim 6 mg Wintergreen",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Wintergreen",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-6mg-wintergreen-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-6mg-wintergreen/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-6mg-wintergreen-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-9mg-blueberry",
    "slug": "egp-slim-9mg-blueberry",
    "productName": "EGP Slim 9 mg Blueberry",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blueberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "9 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 9 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-9mg-blueberry-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-9mg-blueberry/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-9mg-blueberry-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-9mg-citrus-chill",
    "slug": "egp-slim-9mg-citrus-chill",
    "productName": "EGP Slim 9 mg Citrus Chill",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Citrus Chill",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "9 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 9 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-9mg-citrus-chill-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-9mg-citrus-chill/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-9mg-citrus-chill-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-9mg-grape",
    "slug": "egp-slim-9mg-grape",
    "productName": "EGP Slim 9 mg Grape",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "9 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 9 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-9mg-grape-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-9mg-grape/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-9mg-grape-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-9mg-ice-mint",
    "slug": "egp-slim-9mg-ice-mint",
    "productName": "EGP Slim 9 mg Ice Mint",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Ice Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "9 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 9 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-9mg-ice-mint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-9mg-ice-mint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-9mg-ice-mint-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-9mg-mango",
    "slug": "egp-slim-9mg-mango",
    "productName": "EGP Slim 9 mg Mango",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mango",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "9 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 9 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-9mg-mango-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-9mg-mango/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-9mg-mango-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-9mg-spearmint",
    "slug": "egp-slim-9mg-spearmint",
    "productName": "EGP Slim 9 mg Spearmint",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Spearmint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "9 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 9 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-9mg-spearmint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-9mg-spearmint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-9mg-spearmint-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-9mg-watermelon",
    "slug": "egp-slim-9mg-watermelon",
    "productName": "EGP Slim 9 mg Watermelon",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Watermelon",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "9 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 9 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-9mg-watermelon-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-9mg-watermelon/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-9mg-watermelon-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "egp-slim-9mg-wintergreen",
    "slug": "egp-slim-9mg-wintergreen",
    "productName": "EGP Slim 9 mg Wintergreen",
    "brandId": "egp",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Wintergreen",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://egpouch.com/",
    "localizedShortDescription": {
      "en": "9 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 9 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "egp-slim-9mg-wintergreen-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/egp-slim-9mg-wintergreen/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "egp-slim-9mg-wintergreen-brand",
        "sourceName": "EGP official corporate page",
        "sourceUrl": "https://egpouch.com/what-egp/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "general-one-vit-white-portion",
    "slug": "general-one-vit-white-portion",
    "productName": "General ONE Vit White Portion",
    "brandId": "general",
    "series": "ONE",
    "categoryId": "oral-smokeless-tobacco",
    "formatId": "pouch",
    "subcategory": "Swedish Snus",
    "manufacturerId": "swedish-match-ab",
    "parentCompany": "Philip Morris International (PMI)",
    "countryOfOrigin": "Sweden",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": true,
    "tobaccoFree": false,
    "flavor": {
      "name": "Bergamot & Citrus",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 13,
      "nicotinePerUnit": 13,
      "nicotineSource": "tobacco-material",
      "nicotineStrength": "13 mg per portion"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "tobacco-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim White"
    },
    "officialWebsite": "https://www.swedishmatch.se/",
    "localizedShortDescription": {
      "en": "Traditional Swedish tobacco snus (13 mg nicotine per portion; 20 portions per can).",
      "zh": "传统瑞典烟草型口含烟（Snus），每袋含尼古丁 13 毫克，每罐 20 袋。"
    },
    "sources": [
      {
        "id": "general-one-vit-white-portion-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/general-one-vit-white-portion/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "general-one-vit-white-portion-mfg",
        "sourceName": "Swedish Match AB official business page",
        "sourceUrl": "https://www.swedishmatch.com/Our-business/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "goteborgs-rape-xr-white-portion",
    "slug": "goteborgs-rape-xr-white-portion",
    "productName": "Göteborgs Rapé XR White Portion",
    "brandId": "goteborgs-rape",
    "series": "XR",
    "categoryId": "oral-smokeless-tobacco",
    "formatId": "pouch",
    "subcategory": "Swedish Snus",
    "manufacturerId": "swedish-match-ab",
    "parentCompany": "Philip Morris International (PMI)",
    "countryOfOrigin": "Sweden",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": true,
    "tobaccoFree": false,
    "flavor": {
      "name": "Traditional Göteborgs Rapé",
      "category": "tobacco flavor"
    },
    "nicotine": {
      "nicotineStrengthMg": 10.8,
      "nicotinePerUnit": 10.8,
      "nicotineSource": "tobacco-material",
      "nicotineStrength": "10.8 mg per portion"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "tobacco-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim White"
    },
    "officialWebsite": "https://www.swedishmatch.se/",
    "localizedShortDescription": {
      "en": "Traditional Swedish tobacco snus (10.8 mg nicotine per portion; 20 portions per can).",
      "zh": "传统瑞典烟草型口含烟（Snus），每袋含尼古丁 10.8 毫克，每罐 20 袋。"
    },
    "sources": [
      {
        "id": "goteborgs-rape-xr-white-portion-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/goteborgs-rape-xr-white-portion/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "goteborgs-rape-xr-white-portion-mfg",
        "sourceName": "Swedish Match AB official business page",
        "sourceUrl": "https://www.swedishmatch.com/Our-business/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "helwit-banana-strong-7-5mg",
    "slug": "helwit-banana-strong-7-5mg",
    "productName": "HELWIT Banana Strong 7.5 mg",
    "brandId": "helwit",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Banana",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 7.5,
      "nicotinePerUnit": 7.5,
      "nicotineStrength": "7.5 mg per pouch (15 mg/g)",
      "nicotinePerGram": 15
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 500,
      "netWeightG": 10,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.helwit.com/",
    "localizedShortDescription": {
      "en": "7.5 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 7.5 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "helwit-banana-strong-7-5mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/helwit-banana-strong-7-5mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "helwit-banana-strong-7-5mg-mfg",
        "sourceName": "Yoik AB official company profile",
        "sourceUrl": "https://yoikab.com/about-us/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "helwit-blueberry-4-5mg",
    "slug": "helwit-blueberry-4-5mg",
    "productName": "HELWIT Blueberry 4.5 mg",
    "brandId": "helwit",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blueberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 4.5,
      "nicotinePerUnit": 4.5,
      "nicotineStrength": "4.5 mg per pouch (9 mg/g)",
      "nicotinePerGram": 9
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 500,
      "netWeightG": 10,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.helwit.com/",
    "localizedShortDescription": {
      "en": "4.5 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 4.5 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "helwit-blueberry-4-5mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/helwit-blueberry-4-5mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "helwit-blueberry-4-5mg-mfg",
        "sourceName": "Yoik AB official company profile",
        "sourceUrl": "https://yoikab.com/about-us/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "helwit-blueberry-strong-7-5mg",
    "slug": "helwit-blueberry-strong-7-5mg",
    "productName": "HELWIT Blueberry Strong 7.5 mg",
    "brandId": "helwit",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blueberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 7.5,
      "nicotinePerUnit": 7.5,
      "nicotineStrength": "7.5 mg per pouch (15 mg/g)",
      "nicotinePerGram": 15
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 500,
      "netWeightG": 10,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.helwit.com/",
    "localizedShortDescription": {
      "en": "7.5 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 7.5 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "helwit-blueberry-strong-7-5mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/helwit-blueberry-strong-7-5mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "helwit-blueberry-strong-7-5mg-mfg",
        "sourceName": "Yoik AB official company profile",
        "sourceUrl": "https://yoikab.com/about-us/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "helwit-cherry-4-5mg",
    "slug": "helwit-cherry-4-5mg",
    "productName": "HELWIT Cherry 4.5 mg",
    "brandId": "helwit",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cherry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 4.5,
      "nicotinePerUnit": 4.5,
      "nicotineStrength": "4.5 mg per pouch (9 mg/g)",
      "nicotinePerGram": 9
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 500,
      "netWeightG": 10,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.helwit.com/",
    "localizedShortDescription": {
      "en": "4.5 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 4.5 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "helwit-cherry-4-5mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/helwit-cherry-4-5mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "helwit-cherry-4-5mg-mfg",
        "sourceName": "Yoik AB official company profile",
        "sourceUrl": "https://yoikab.com/about-us/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "helwit-cola-strong-7-5mg",
    "slug": "helwit-cola-strong-7-5mg",
    "productName": "HELWIT Cola Strong 7.5 mg",
    "brandId": "helwit",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cola",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 7.5,
      "nicotinePerUnit": 7.5,
      "nicotineStrength": "7.5 mg per pouch (15 mg/g)",
      "nicotinePerGram": 15
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 500,
      "netWeightG": 10,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.helwit.com/",
    "localizedShortDescription": {
      "en": "7.5 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 7.5 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "helwit-cola-strong-7-5mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/helwit-cola-strong-7-5mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "helwit-cola-strong-7-5mg-mfg",
        "sourceName": "Yoik AB official company profile",
        "sourceUrl": "https://yoikab.com/about-us/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "helwit-menthol-strong-6mg",
    "slug": "helwit-menthol-strong-6mg",
    "productName": "HELWIT Menthol Strong 6 mg",
    "brandId": "helwit",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Menthol",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch (12 mg/g)",
      "nicotinePerGram": 12
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 500,
      "netWeightG": 10,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.helwit.com/",
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "helwit-menthol-strong-6mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/helwit-menthol-strong-6mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "helwit-menthol-strong-6mg-mfg",
        "sourceName": "Yoik AB official company profile",
        "sourceUrl": "https://yoikab.com/about-us/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "helwit-mint-3-5mg",
    "slug": "helwit-mint-3-5mg",
    "productName": "HELWIT Mint 3.5 mg",
    "brandId": "helwit",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 3.5,
      "nicotinePerUnit": 3.5,
      "nicotineStrength": "3.5 mg per pouch (7 mg/g)",
      "nicotinePerGram": 7
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 500,
      "netWeightG": 10,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.helwit.com/",
    "localizedShortDescription": {
      "en": "3.5 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 3.5 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "helwit-mint-3-5mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/helwit-mint-3-5mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "helwit-mint-3-5mg-mfg",
        "sourceName": "Yoik AB official company profile",
        "sourceUrl": "https://yoikab.com/about-us/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "helwit-mocha-4-5mg",
    "slug": "helwit-mocha-4-5mg",
    "productName": "HELWIT Mocha 4.5 mg",
    "brandId": "helwit",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mocha",
      "category": "coffee"
    },
    "nicotine": {
      "nicotineStrengthMg": 4.5,
      "nicotinePerUnit": 4.5,
      "nicotineStrength": "4.5 mg per pouch (9 mg/g)",
      "nicotinePerGram": 9
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 500,
      "netWeightG": 10,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.helwit.com/",
    "localizedShortDescription": {
      "en": "4.5 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 4.5 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "helwit-mocha-4-5mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/helwit-mocha-4-5mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "helwit-mocha-4-5mg-mfg",
        "sourceName": "Yoik AB official company profile",
        "sourceUrl": "https://yoikab.com/about-us/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "helwit-mocha-strong-7-5mg",
    "slug": "helwit-mocha-strong-7-5mg",
    "productName": "HELWIT Mocha Strong 7.5 mg",
    "brandId": "helwit",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mocha",
      "category": "coffee"
    },
    "nicotine": {
      "nicotineStrengthMg": 7.5,
      "nicotinePerUnit": 7.5,
      "nicotineStrength": "7.5 mg per pouch (15 mg/g)",
      "nicotinePerGram": 15
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 500,
      "netWeightG": 10,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.helwit.com/",
    "localizedShortDescription": {
      "en": "7.5 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 7.5 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "helwit-mocha-strong-7-5mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/helwit-mocha-strong-7-5mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "helwit-mocha-strong-7-5mg-mfg",
        "sourceName": "Yoik AB official company profile",
        "sourceUrl": "https://yoikab.com/about-us/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "helwit-orange-4-5mg",
    "slug": "helwit-orange-4-5mg",
    "productName": "HELWIT Orange 4.5 mg",
    "brandId": "helwit",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Orange",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 4.5,
      "nicotinePerUnit": 4.5,
      "nicotineStrength": "4.5 mg per pouch (9 mg/g)",
      "nicotinePerGram": 9
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 500,
      "netWeightG": 10,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.helwit.com/",
    "localizedShortDescription": {
      "en": "4.5 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 4.5 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "helwit-orange-4-5mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/helwit-orange-4-5mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "helwit-orange-4-5mg-mfg",
        "sourceName": "Yoik AB official company profile",
        "sourceUrl": "https://yoikab.com/about-us/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "helwit-strawberry-4-5mg",
    "slug": "helwit-strawberry-4-5mg",
    "productName": "HELWIT Strawberry 4.5 mg",
    "brandId": "helwit",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Strawberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 4.5,
      "nicotinePerUnit": 4.5,
      "nicotineStrength": "4.5 mg per pouch (9 mg/g)",
      "nicotinePerGram": 9
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 500,
      "netWeightG": 10,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.helwit.com/",
    "localizedShortDescription": {
      "en": "4.5 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 4.5 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "helwit-strawberry-4-5mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/helwit-strawberry-4-5mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "helwit-strawberry-4-5mg-mfg",
        "sourceName": "Yoik AB official company profile",
        "sourceUrl": "https://yoikab.com/about-us/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "helwit-vanilla-3-5mg",
    "slug": "helwit-vanilla-3-5mg",
    "productName": "HELWIT Vanilla 3.5 mg",
    "brandId": "helwit",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Vanilla",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 3.5,
      "nicotinePerUnit": 3.5,
      "nicotineStrength": "3.5 mg per pouch (7 mg/g)",
      "nicotinePerGram": 7
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 500,
      "netWeightG": 10,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.helwit.com/",
    "localizedShortDescription": {
      "en": "3.5 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 3.5 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "helwit-vanilla-3-5mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/helwit-vanilla-3-5mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "helwit-vanilla-3-5mg-mfg",
        "sourceName": "Yoik AB official company profile",
        "sourceUrl": "https://yoikab.com/about-us/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "helwit-watermelon-3-5mg",
    "slug": "helwit-watermelon-3-5mg",
    "productName": "HELWIT Watermelon 3.5 mg",
    "brandId": "helwit",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Watermelon",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 3.5,
      "nicotinePerUnit": 3.5,
      "nicotineStrength": "3.5 mg per pouch (7 mg/g)",
      "nicotinePerGram": 7
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 500,
      "netWeightG": 10,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.helwit.com/",
    "localizedShortDescription": {
      "en": "3.5 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 3.5 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "helwit-watermelon-3-5mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/helwit-watermelon-3-5mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "helwit-watermelon-3-5mg-mfg",
        "sourceName": "Yoik AB official company profile",
        "sourceUrl": "https://yoikab.com/about-us/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "helwit-wintermint-4-5mg",
    "slug": "helwit-wintermint-4-5mg",
    "productName": "HELWIT Wintermint 4.5 mg",
    "brandId": "helwit",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Wintermint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 4.5,
      "nicotinePerUnit": 4.5,
      "nicotineStrength": "4.5 mg per pouch (9 mg/g)",
      "nicotinePerGram": 9
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 500,
      "netWeightG": 10,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.helwit.com/",
    "localizedShortDescription": {
      "en": "4.5 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 4.5 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "helwit-wintermint-4-5mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/helwit-wintermint-4-5mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "helwit-wintermint-4-5mg-mfg",
        "sourceName": "Yoik AB official company profile",
        "sourceUrl": "https://yoikab.com/about-us/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-arasaka-12mg",
    "slug": "iceberg-arasaka-12mg",
    "productName": "ICEBERG Arasaka 12 mg",
    "brandId": "iceberg",
    "series": "Medium",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Arasaka",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 12,
      "nicotinePerUnit": 12,
      "nicotinePerGram": 20,
      "nicotineStrength": "12 mg per pouch (20 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Super Slim",
      "moisture": "Moist"
    },
    "officialWebsite": "https://icebergtobacco.com/products/medium/",
    "localizedShortDescription": {
      "en": "12 mg nicotine per super slim pouch (20 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 12 毫克（20 mg/g），超细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "iceberg-arasaka-12mg-official",
        "sourceName": "ICEBERG Tobacco Medium series specifications",
        "sourceUrl": "https://icebergtobacco.com/products/medium/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-arasaka-12mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-arasaka-12mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-black-120mg",
    "slug": "iceberg-black-120mg",
    "productName": "ICEBERG Black 120mg",
    "brandId": "iceberg",
    "series": "High-Strength Edition",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Black",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrength": "120mg (retail edition label; mg/g vs. per-pouch basis pending primary manufacturer confirmation)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://icebergtobacco.com/",
    "localizedShortDescription": {
      "en": "Storefront-labeled 120mg edition; 20 slim pouches per can (mg/g vs. mg/pouch pending primary sheet).",
      "zh": "零售标称 120mg 规格，每罐 20 袋细长型（mg/g 与单袋换算待厂方核实）。"
    },
    "sources": [
      {
        "id": "iceberg-black-120mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-black-120mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-black-120mg-mfg",
        "sourceName": "ICEBERG TOBACCO Sp. z o.o. manufacturer page",
        "sourceUrl": "https://icebergtobacco.com/about/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-black-12mg",
    "slug": "iceberg-black-12mg",
    "productName": "ICEBERG Black 12 mg",
    "brandId": "iceberg",
    "series": "Medium",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Black",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 12,
      "nicotinePerUnit": 12,
      "nicotinePerGram": 20,
      "nicotineStrength": "12 mg per pouch (20 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Super Slim",
      "moisture": "Moist"
    },
    "officialWebsite": "https://icebergtobacco.com/products/medium/",
    "localizedShortDescription": {
      "en": "12 mg nicotine per super slim pouch (20 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 12 毫克（20 mg/g），超细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "iceberg-black-12mg-official",
        "sourceName": "ICEBERG Tobacco Medium series specifications",
        "sourceUrl": "https://icebergtobacco.com/products/medium/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-black-12mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-black-12mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-blackcurrant-12mg",
    "slug": "iceberg-blackcurrant-12mg",
    "productName": "ICEBERG Blackcurrant 12 mg",
    "brandId": "iceberg",
    "series": "Medium",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blackcurrant",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 12,
      "nicotinePerUnit": 12,
      "nicotinePerGram": 20,
      "nicotineStrength": "12 mg per pouch (20 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Super Slim",
      "moisture": "Moist"
    },
    "officialWebsite": "https://icebergtobacco.com/products/medium/",
    "localizedShortDescription": {
      "en": "12 mg nicotine per super slim pouch (20 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 12 毫克（20 mg/g），超细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "iceberg-blackcurrant-12mg-official",
        "sourceName": "ICEBERG Tobacco Medium series specifications",
        "sourceUrl": "https://icebergtobacco.com/products/medium/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-blackcurrant-12mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-blackcurrant-12mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-cherry-12mg",
    "slug": "iceberg-cherry-12mg",
    "productName": "ICEBERG Cherry 12 mg",
    "brandId": "iceberg",
    "series": "Medium",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cherry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 12,
      "nicotinePerUnit": 12,
      "nicotinePerGram": 20,
      "nicotineStrength": "12 mg per pouch (20 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Super Slim",
      "moisture": "Moist"
    },
    "officialWebsite": "https://icebergtobacco.com/products/medium/",
    "localizedShortDescription": {
      "en": "12 mg nicotine per super slim pouch (20 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 12 毫克（20 mg/g），超细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "iceberg-cherry-12mg-official",
        "sourceName": "ICEBERG Tobacco Medium series specifications",
        "sourceUrl": "https://icebergtobacco.com/products/medium/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-cherry-12mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-cherry-12mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-cola-12mg",
    "slug": "iceberg-cola-12mg",
    "productName": "ICEBERG Cola 12 mg",
    "brandId": "iceberg",
    "series": "Medium",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cola",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 12,
      "nicotinePerUnit": 12,
      "nicotinePerGram": 20,
      "nicotineStrength": "12 mg per pouch (20 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Super Slim",
      "moisture": "Moist"
    },
    "officialWebsite": "https://icebergtobacco.com/products/medium/",
    "localizedShortDescription": {
      "en": "12 mg nicotine per super slim pouch (20 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 12 毫克（20 mg/g），超细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "iceberg-cola-12mg-official",
        "sourceName": "ICEBERG Tobacco Medium series specifications",
        "sourceUrl": "https://icebergtobacco.com/products/medium/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-cola-12mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-cola-12mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-cool-mint-12mg",
    "slug": "iceberg-cool-mint-12mg",
    "productName": "ICEBERG Cool Mint 12 mg",
    "brandId": "iceberg",
    "series": "Medium",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cool Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 12,
      "nicotinePerUnit": 12,
      "nicotinePerGram": 20,
      "nicotineStrength": "12 mg per pouch (20 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Super Slim",
      "moisture": "Moist"
    },
    "officialWebsite": "https://icebergtobacco.com/products/medium/",
    "localizedShortDescription": {
      "en": "12 mg nicotine per super slim pouch (20 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 12 毫克（20 mg/g），超细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "iceberg-cool-mint-12mg-official",
        "sourceName": "ICEBERG Tobacco Medium series specifications",
        "sourceUrl": "https://icebergtobacco.com/products/medium/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-cool-mint-12mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-cool-mint-12mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-crazy-mix-120mg",
    "slug": "iceberg-crazy-mix-120mg",
    "productName": "ICEBERG Crazy Mix 120mg",
    "brandId": "iceberg",
    "series": "High-Strength Edition",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Crazy Mix",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrength": "120mg (retail edition label; mg/g vs. per-pouch basis pending primary manufacturer confirmation)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://icebergtobacco.com/",
    "localizedShortDescription": {
      "en": "Storefront-labeled 120mg edition; 20 slim pouches per can (mg/g vs. mg/pouch pending primary sheet).",
      "zh": "零售标称 120mg 规格，每罐 20 袋细长型（mg/g 与单袋换算待厂方核实）。"
    },
    "sources": [
      {
        "id": "iceberg-crazy-mix-120mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-crazy-mix-120mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-crazy-mix-120mg-mfg",
        "sourceName": "ICEBERG TOBACCO Sp. z o.o. manufacturer page",
        "sourceUrl": "https://icebergtobacco.com/about/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-double-mint-120mg",
    "slug": "iceberg-double-mint-120mg",
    "productName": "ICEBERG Double Mint 120mg",
    "brandId": "iceberg",
    "series": "High-Strength Edition",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Double Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrength": "120mg (retail edition label; mg/g vs. per-pouch basis pending primary manufacturer confirmation)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://icebergtobacco.com/",
    "localizedShortDescription": {
      "en": "Storefront-labeled 120mg edition; 20 slim pouches per can (mg/g vs. mg/pouch pending primary sheet).",
      "zh": "零售标称 120mg 规格，每罐 20 袋细长型（mg/g 与单袋换算待厂方核实）。"
    },
    "sources": [
      {
        "id": "iceberg-double-mint-120mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-double-mint-120mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-double-mint-120mg-mfg",
        "sourceName": "ICEBERG TOBACCO Sp. z o.o. manufacturer page",
        "sourceUrl": "https://icebergtobacco.com/about/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-emerald-120mg",
    "slug": "iceberg-emerald-120mg",
    "productName": "ICEBERG Emerald 120mg",
    "brandId": "iceberg",
    "series": "High-Strength Edition",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Emerald",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrength": "120mg (retail edition label; mg/g vs. per-pouch basis pending primary manufacturer confirmation)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://icebergtobacco.com/",
    "localizedShortDescription": {
      "en": "Storefront-labeled 120mg edition; 20 slim pouches per can (mg/g vs. mg/pouch pending primary sheet).",
      "zh": "零售标称 120mg 规格，每罐 20 袋细长型（mg/g 与单袋换算待厂方核实）。"
    },
    "sources": [
      {
        "id": "iceberg-emerald-120mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-emerald-120mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-emerald-120mg-mfg",
        "sourceName": "ICEBERG TOBACCO Sp. z o.o. manufacturer page",
        "sourceUrl": "https://icebergtobacco.com/about/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-grape-gum-100mg",
    "slug": "iceberg-grape-gum-100mg",
    "productName": "ICEBERG Grape Gum 100mg",
    "brandId": "iceberg",
    "series": "High-Strength Edition",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape Gum",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrength": "100mg (retail edition label; mg/g vs. per-pouch basis pending primary manufacturer confirmation)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://icebergtobacco.com/",
    "localizedShortDescription": {
      "en": "Storefront-labeled 100mg edition; 20 slim pouches per can (mg/g vs. mg/pouch pending primary sheet).",
      "zh": "零售标称 100mg 规格，每罐 20 袋细长型（mg/g 与单袋换算待厂方核实）。"
    },
    "sources": [
      {
        "id": "iceberg-grape-gum-100mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-grape-gum-100mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-grape-gum-100mg-mfg",
        "sourceName": "ICEBERG TOBACCO Sp. z o.o. manufacturer page",
        "sourceUrl": "https://icebergtobacco.com/about/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-hardcore-black-fury",
    "slug": "iceberg-hardcore-black-fury",
    "productName": "ICEBERG Hardcore Black Fury",
    "brandId": "iceberg",
    "series": "Hardcore",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Black Fury",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrength": "160mg (retail edition label; mg/g vs. per-pouch basis pending primary manufacturer confirmation)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://icebergtobacco.com/",
    "localizedShortDescription": {
      "en": "Storefront-labeled 160mg edition; 20 slim pouches per can (mg/g vs. mg/pouch pending primary sheet).",
      "zh": "零售标称 160mg 规格，每罐 20 袋细长型（mg/g 与单袋换算待厂方核实）。"
    },
    "sources": [
      {
        "id": "iceberg-hardcore-black-fury-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-hardcore-black-fury/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-hardcore-black-fury-mfg",
        "sourceName": "ICEBERG TOBACCO Sp. z o.o. manufacturer page",
        "sourceUrl": "https://icebergtobacco.com/about/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-hardcore-dark-matter",
    "slug": "iceberg-hardcore-dark-matter",
    "productName": "ICEBERG Hardcore Dark Matter",
    "brandId": "iceberg",
    "series": "Hardcore",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Dark Matter",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrength": "160mg (retail edition label; mg/g vs. per-pouch basis pending primary manufacturer confirmation)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://icebergtobacco.com/",
    "localizedShortDescription": {
      "en": "Storefront-labeled 160mg edition; 20 slim pouches per can (mg/g vs. mg/pouch pending primary sheet).",
      "zh": "零售标称 160mg 规格，每罐 20 袋细长型（mg/g 与单袋换算待厂方核实）。"
    },
    "sources": [
      {
        "id": "iceberg-hardcore-dark-matter-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-hardcore-dark-matter/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-hardcore-dark-matter-mfg",
        "sourceName": "ICEBERG TOBACCO Sp. z o.o. manufacturer page",
        "sourceUrl": "https://icebergtobacco.com/about/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-hardcore-frozen-pulse",
    "slug": "iceberg-hardcore-frozen-pulse",
    "productName": "ICEBERG Hardcore Frozen Pulse",
    "brandId": "iceberg",
    "series": "Hardcore",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Frozen Pulse",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrength": "160mg (retail edition label; mg/g vs. per-pouch basis pending primary manufacturer confirmation)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://icebergtobacco.com/",
    "localizedShortDescription": {
      "en": "Storefront-labeled 160mg edition; 20 slim pouches per can (mg/g vs. mg/pouch pending primary sheet).",
      "zh": "零售标称 160mg 规格，每罐 20 袋细长型（mg/g 与单袋换算待厂方核实）。"
    },
    "sources": [
      {
        "id": "iceberg-hardcore-frozen-pulse-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-hardcore-frozen-pulse/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-hardcore-frozen-pulse-mfg",
        "sourceName": "ICEBERG TOBACCO Sp. z o.o. manufacturer page",
        "sourceUrl": "https://icebergtobacco.com/about/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-hot-ace-blueberry-100mg",
    "slug": "iceberg-hot-ace-blueberry-100mg",
    "productName": "ICEBERG Hot ACE Blueberry 100mg",
    "brandId": "iceberg",
    "series": "Hot ACE",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blueberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrength": "100mg (retail edition label; mg/g vs. per-pouch basis pending primary manufacturer confirmation)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://icebergtobacco.com/",
    "localizedShortDescription": {
      "en": "Storefront-labeled 100mg edition; 20 slim pouches per can (mg/g vs. mg/pouch pending primary sheet).",
      "zh": "零售标称 100mg 规格，每罐 20 袋细长型（mg/g 与单袋换算待厂方核实）。"
    },
    "sources": [
      {
        "id": "iceberg-hot-ace-blueberry-100mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-hot-ace-blueberry-100mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-hot-ace-blueberry-100mg-mfg",
        "sourceName": "ICEBERG TOBACCO Sp. z o.o. manufacturer page",
        "sourceUrl": "https://icebergtobacco.com/about/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-hot-ace-grape-100mg",
    "slug": "iceberg-hot-ace-grape-100mg",
    "productName": "ICEBERG Hot ACE Grape 100mg",
    "brandId": "iceberg",
    "series": "Hot ACE",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrength": "100mg (retail edition label; mg/g vs. per-pouch basis pending primary manufacturer confirmation)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://icebergtobacco.com/",
    "localizedShortDescription": {
      "en": "Storefront-labeled 100mg edition; 20 slim pouches per can (mg/g vs. mg/pouch pending primary sheet).",
      "zh": "零售标称 100mg 规格，每罐 20 袋细长型（mg/g 与单袋换算待厂方核实）。"
    },
    "sources": [
      {
        "id": "iceberg-hot-ace-grape-100mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-hot-ace-grape-100mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-hot-ace-grape-100mg-mfg",
        "sourceName": "ICEBERG TOBACCO Sp. z o.o. manufacturer page",
        "sourceUrl": "https://icebergtobacco.com/about/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-hot-ace-mango-100mg",
    "slug": "iceberg-hot-ace-mango-100mg",
    "productName": "ICEBERG Hot ACE Mango 100mg",
    "brandId": "iceberg",
    "series": "Hot ACE",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mango",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrength": "100mg (retail edition label; mg/g vs. per-pouch basis pending primary manufacturer confirmation)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://icebergtobacco.com/",
    "localizedShortDescription": {
      "en": "Storefront-labeled 100mg edition; 20 slim pouches per can (mg/g vs. mg/pouch pending primary sheet).",
      "zh": "零售标称 100mg 规格，每罐 20 袋细长型（mg/g 与单袋换算待厂方核实）。"
    },
    "sources": [
      {
        "id": "iceberg-hot-ace-mango-100mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-hot-ace-mango-100mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-hot-ace-mango-100mg-mfg",
        "sourceName": "ICEBERG TOBACCO Sp. z o.o. manufacturer page",
        "sourceUrl": "https://icebergtobacco.com/about/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-hot-ace-orange-100mg",
    "slug": "iceberg-hot-ace-orange-100mg",
    "productName": "ICEBERG Hot ACE Orange 100mg",
    "brandId": "iceberg",
    "series": "Hot ACE",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Orange",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrength": "100mg (retail edition label; mg/g vs. per-pouch basis pending primary manufacturer confirmation)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://icebergtobacco.com/",
    "localizedShortDescription": {
      "en": "Storefront-labeled 100mg edition; 20 slim pouches per can (mg/g vs. mg/pouch pending primary sheet).",
      "zh": "零售标称 100mg 规格，每罐 20 袋细长型（mg/g 与单袋换算待厂方核实）。"
    },
    "sources": [
      {
        "id": "iceberg-hot-ace-orange-100mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-hot-ace-orange-100mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-hot-ace-orange-100mg-mfg",
        "sourceName": "ICEBERG TOBACCO Sp. z o.o. manufacturer page",
        "sourceUrl": "https://icebergtobacco.com/about/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-kiwi-strawberry-12mg",
    "slug": "iceberg-kiwi-strawberry-12mg",
    "productName": "ICEBERG Kiwi Strawberry 12 mg",
    "brandId": "iceberg",
    "series": "Medium",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Kiwi Strawberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 12,
      "nicotinePerUnit": 12,
      "nicotinePerGram": 20,
      "nicotineStrength": "12 mg per pouch (20 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Super Slim",
      "moisture": "Moist"
    },
    "officialWebsite": "https://icebergtobacco.com/products/medium/",
    "localizedShortDescription": {
      "en": "12 mg nicotine per super slim pouch (20 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 12 毫克（20 mg/g），超细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "iceberg-kiwi-strawberry-12mg-official",
        "sourceName": "ICEBERG Tobacco Medium series specifications",
        "sourceUrl": "https://icebergtobacco.com/products/medium/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-kiwi-strawberry-12mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-kiwi-strawberry-12mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-mango-banana-12mg",
    "slug": "iceberg-mango-banana-12mg",
    "productName": "ICEBERG Mango Banana 12 mg",
    "brandId": "iceberg",
    "series": "Medium",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mango Banana",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 12,
      "nicotinePerUnit": 12,
      "nicotinePerGram": 20,
      "nicotineStrength": "12 mg per pouch (20 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Super Slim",
      "moisture": "Moist"
    },
    "officialWebsite": "https://icebergtobacco.com/products/medium/",
    "localizedShortDescription": {
      "en": "12 mg nicotine per super slim pouch (20 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 12 毫克（20 mg/g），超细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "iceberg-mango-banana-12mg-official",
        "sourceName": "ICEBERG Tobacco Medium series specifications",
        "sourceUrl": "https://icebergtobacco.com/products/medium/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-mango-banana-12mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-mango-banana-12mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-mint-explosion-12mg",
    "slug": "iceberg-mint-explosion-12mg",
    "productName": "ICEBERG Mint Explosion 12 mg",
    "brandId": "iceberg",
    "series": "Medium",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mint Explosion",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 12,
      "nicotinePerUnit": 12,
      "nicotinePerGram": 20,
      "nicotineStrength": "12 mg per pouch (20 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Super Slim",
      "moisture": "Moist"
    },
    "officialWebsite": "https://icebergtobacco.com/products/medium/",
    "localizedShortDescription": {
      "en": "12 mg nicotine per super slim pouch (20 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 12 毫克（20 mg/g），超细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "iceberg-mint-explosion-12mg-official",
        "sourceName": "ICEBERG Tobacco Medium series specifications",
        "sourceUrl": "https://icebergtobacco.com/products/medium/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-mint-explosion-12mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-mint-explosion-12mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-sour-berries-120mg",
    "slug": "iceberg-sour-berries-120mg",
    "productName": "ICEBERG Sour Berries 120mg",
    "brandId": "iceberg",
    "series": "High-Strength Edition",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Sour Berries",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrength": "120mg (retail edition label; mg/g vs. per-pouch basis pending primary manufacturer confirmation)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://icebergtobacco.com/",
    "localizedShortDescription": {
      "en": "Storefront-labeled 120mg edition; 20 slim pouches per can (mg/g vs. mg/pouch pending primary sheet).",
      "zh": "零售标称 120mg 规格，每罐 20 袋细长型（mg/g 与单袋换算待厂方核实）。"
    },
    "sources": [
      {
        "id": "iceberg-sour-berries-120mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-sour-berries-120mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-sour-berries-120mg-mfg",
        "sourceName": "ICEBERG TOBACCO Sp. z o.o. manufacturer page",
        "sourceUrl": "https://icebergtobacco.com/about/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-strip-black",
    "slug": "iceberg-strip-black",
    "productName": "ICEBERG Strip Black",
    "brandId": "iceberg",
    "series": "Strips",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "Non-dissolvable ultra-thin nicotine strip",
    "physicalFormDetails": {
      "shape": "strip",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Resealable zip-lock soft pack (55 strips)"
    },
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Black",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 11,
      "nicotinePerUnit": 11,
      "nicotineStrength": "11 mg per strip"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 55
    },
    "officialWebsite": "https://icebergstrips.com/",
    "localizedShortDescription": {
      "en": "11 mg nicotine per non-dissolvable ultra-thin strip; 55 strips per pack.",
      "zh": "每条含尼古丁 11 毫克，不可溶超薄口含贴条；每包 55 条。"
    },
    "sources": [
      {
        "id": "iceberg-strip-black-official",
        "sourceName": "ICEBERG Strips official brand site",
        "sourceUrl": "https://icebergstrips.com/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-strip-black-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/nicotine-strips/iceberg-strip-black/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-strip-energy",
    "slug": "iceberg-strip-energy",
    "productName": "ICEBERG Strip Energy",
    "historicalNames": [
      "ICEBERG Strip Engergy"
    ],
    "brandId": "iceberg",
    "series": "Strips",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "Non-dissolvable ultra-thin nicotine strip",
    "physicalFormDetails": {
      "shape": "strip",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Resealable zip-lock soft pack (55 strips)"
    },
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Energy",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 11,
      "nicotinePerUnit": 11,
      "nicotineStrength": "11 mg per strip"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 55
    },
    "officialWebsite": "https://icebergstrips.com/",
    "localizedShortDescription": {
      "en": "11 mg nicotine per non-dissolvable ultra-thin strip; 55 strips per pack.",
      "zh": "每条含尼古丁 11 毫克，不可溶超薄口含贴条；每包 55 条。"
    },
    "sources": [
      {
        "id": "iceberg-strip-energy-official",
        "sourceName": "ICEBERG Strips official brand site",
        "sourceUrl": "https://icebergstrips.com/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-strip-energy-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/nicotine-strips/iceberg-strip-engergy/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-strip-grape",
    "slug": "iceberg-strip-grape",
    "productName": "ICEBERG Strip Grape",
    "brandId": "iceberg",
    "series": "Strips",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "Non-dissolvable ultra-thin nicotine strip",
    "physicalFormDetails": {
      "shape": "strip",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Resealable zip-lock soft pack (55 strips)"
    },
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 11,
      "nicotinePerUnit": 11,
      "nicotineStrength": "11 mg per strip"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 55
    },
    "officialWebsite": "https://icebergstrips.com/",
    "localizedShortDescription": {
      "en": "11 mg nicotine per non-dissolvable ultra-thin strip; 55 strips per pack.",
      "zh": "每条含尼古丁 11 毫克，不可溶超薄口含贴条；每包 55 条。"
    },
    "sources": [
      {
        "id": "iceberg-strip-grape-official",
        "sourceName": "ICEBERG Strips official brand site",
        "sourceUrl": "https://icebergstrips.com/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-strip-grape-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/nicotine-strips/iceberg-strip-grape/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-strip-mint",
    "slug": "iceberg-strip-mint",
    "productName": "ICEBERG Strip Mint",
    "brandId": "iceberg",
    "series": "Strips",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "Non-dissolvable ultra-thin nicotine strip",
    "physicalFormDetails": {
      "shape": "strip",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Resealable zip-lock soft pack (55 strips)"
    },
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 11,
      "nicotinePerUnit": 11,
      "nicotineStrength": "11 mg per strip"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 55
    },
    "officialWebsite": "https://icebergstrips.com/",
    "localizedShortDescription": {
      "en": "11 mg nicotine per non-dissolvable ultra-thin strip; 55 strips per pack.",
      "zh": "每条含尼古丁 11 毫克，不可溶超薄口含贴条；每包 55 条。"
    },
    "sources": [
      {
        "id": "iceberg-strip-mint-official",
        "sourceName": "ICEBERG Strips official brand site",
        "sourceUrl": "https://icebergstrips.com/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-strip-mint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/nicotine-strips/iceberg-strip-mint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-strip-peach",
    "slug": "iceberg-strip-peach",
    "productName": "ICEBERG Strip Peach",
    "brandId": "iceberg",
    "series": "Strips",
    "categoryId": "nicotine-films",
    "formatId": "film",
    "subcategory": "Non-dissolvable ultra-thin nicotine strip",
    "physicalFormDetails": {
      "shape": "strip",
      "unitization": "pre-portioned",
      "useMode": "placement",
      "commercialPresentation": "Resealable zip-lock soft pack (55 strips)"
    },
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Peach",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 11,
      "nicotinePerUnit": 11,
      "nicotineStrength": "11 mg per strip"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "polymer-film"
    ],
    "specifications": {
      "kind": "film",
      "piecesPerPack": 55
    },
    "officialWebsite": "https://icebergstrips.com/",
    "localizedShortDescription": {
      "en": "11 mg nicotine per non-dissolvable ultra-thin strip; 55 strips per pack.",
      "zh": "每条含尼古丁 11 毫克，不可溶超薄口含贴条；每包 55 条。"
    },
    "sources": [
      {
        "id": "iceberg-strip-peach-official",
        "sourceName": "ICEBERG Strips official brand site",
        "sourceUrl": "https://icebergstrips.com/",
        "sourceType": "official-brand",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-strip-peach-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/nicotine-strips/iceberg-strip-peach/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-watermelon-12mg",
    "slug": "iceberg-watermelon-12mg",
    "productName": "ICEBERG Watermelon 12 mg",
    "brandId": "iceberg",
    "series": "Medium",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Watermelon",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 12,
      "nicotinePerUnit": 12,
      "nicotinePerGram": 20,
      "nicotineStrength": "12 mg per pouch (20 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Super Slim",
      "moisture": "Moist"
    },
    "officialWebsite": "https://icebergtobacco.com/products/medium/",
    "localizedShortDescription": {
      "en": "12 mg nicotine per super slim pouch (20 mg/g); 20 pouches per can.",
      "zh": "每袋含尼古丁 12 毫克（20 mg/g），超细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "iceberg-watermelon-12mg-official",
        "sourceName": "ICEBERG Tobacco Medium series specifications",
        "sourceUrl": "https://icebergtobacco.com/products/medium/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-watermelon-12mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-watermelon-12mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "verified",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "iceberg-watermelon-mint-gum-100mg",
    "slug": "iceberg-watermelon-mint-gum-100mg",
    "productName": "ICEBERG Watermelon Mint Gum 100mg",
    "brandId": "iceberg",
    "series": "High-Strength Edition",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Watermelon Mint Gum",
      "category": "fruit-mint"
    },
    "nicotine": {
      "nicotineStrength": "100mg (retail edition label; mg/g vs. per-pouch basis pending primary manufacturer confirmation)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://icebergtobacco.com/",
    "localizedShortDescription": {
      "en": "Storefront-labeled 100mg edition; 20 slim pouches per can (mg/g vs. mg/pouch pending primary sheet).",
      "zh": "零售标称 100mg 规格，每罐 20 袋细长型（mg/g 与单袋换算待厂方核实）。"
    },
    "sources": [
      {
        "id": "iceberg-watermelon-mint-gum-100mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/iceberg-watermelon-mint-gum-100mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "iceberg-watermelon-mint-gum-100mg-mfg",
        "sourceName": "ICEBERG TOBACCO Sp. z o.o. manufacturer page",
        "sourceUrl": "https://icebergtobacco.com/about/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "killa-apple",
    "slug": "killa-apple",
    "productName": "KILLA Apple",
    "brandId": "killa",
    "series": "Core",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Apple",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 12.8,
      "nicotinePerUnit": 12.8,
      "nicotinePerGram": 16,
      "nicotineStrength": "12.8 mg per pouch (16 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 800,
      "netWeightG": 16,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "12.8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 12.8 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "killa-apple-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/killa-apple/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "killa-apple-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "killa-banana-ice",
    "slug": "killa-banana-ice",
    "productName": "KILLA Banana Ice",
    "brandId": "killa",
    "series": "Core",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Banana Ice",
      "category": "fruit-mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 12.8,
      "nicotinePerUnit": 12.8,
      "nicotinePerGram": 16,
      "nicotineStrength": "12.8 mg per pouch (16 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 800,
      "netWeightG": 16,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "12.8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 12.8 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "killa-banana-ice-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/killa-banana-ice/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "killa-banana-ice-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "killa-blueberry",
    "slug": "killa-blueberry",
    "productName": "KILLA Blueberry",
    "brandId": "killa",
    "series": "Core",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blueberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 13.2,
      "nicotinePerUnit": 13.2,
      "nicotinePerGram": 16.5,
      "nicotineStrength": "13.2 mg per pouch (16.5 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 800,
      "netWeightG": 16,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "13.2 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 13.2 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "killa-blueberry-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/killa-blueberry/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "killa-blueberry-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "killa-bubblegum",
    "slug": "killa-bubblegum",
    "productName": "KILLA Bubblegum",
    "brandId": "killa",
    "series": "Core",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Bubblegum",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 12.8,
      "nicotinePerUnit": 12.8,
      "nicotinePerGram": 16,
      "nicotineStrength": "12.8 mg per pouch (16 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 800,
      "netWeightG": 16,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "12.8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 12.8 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "killa-bubblegum-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/killa-bubblegum/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "killa-bubblegum-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "killa-cola",
    "slug": "killa-cola",
    "productName": "KILLA Cola",
    "brandId": "killa",
    "series": "Core",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cola",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 13.2,
      "nicotinePerUnit": 13.2,
      "nicotinePerGram": 16.5,
      "nicotineStrength": "13.2 mg per pouch (16.5 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 800,
      "netWeightG": 16,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "13.2 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 13.2 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "killa-cola-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/killa-cola/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "killa-cola-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "killa-cold-mint",
    "slug": "killa-cold-mint",
    "productName": "KILLA Cold Mint",
    "brandId": "killa",
    "series": "Core",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cold Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 12.8,
      "nicotinePerUnit": 12.8,
      "nicotinePerGram": 16,
      "nicotineStrength": "12.8 mg per pouch (16 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 800,
      "netWeightG": 16,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "12.8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 12.8 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "killa-cold-mint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/killa-cold-mint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "killa-cold-mint-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "killa-double-dutch-cold",
    "slug": "killa-double-dutch-cold",
    "productName": "KILLA Double Dutch Cold",
    "brandId": "killa",
    "series": "Core",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Double Dutch Cold",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 12.8,
      "nicotinePerUnit": 12.8,
      "nicotinePerGram": 16,
      "nicotineStrength": "12.8 mg per pouch (16 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 800,
      "netWeightG": 16,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "12.8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 12.8 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "killa-double-dutch-cold-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/killa-double-dutch-cold/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "killa-double-dutch-cold-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "killa-energy",
    "slug": "killa-energy",
    "productName": "KILLA Energy",
    "brandId": "killa",
    "series": "Core",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Energy",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 12.8,
      "nicotinePerUnit": 12.8,
      "nicotinePerGram": 16,
      "nicotineStrength": "12.8 mg per pouch (16 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 800,
      "netWeightG": 16,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "12.8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 12.8 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "killa-energy-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/killa-energy/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "killa-energy-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "killa-exclusive-blue-mint",
    "slug": "killa-exclusive-blue-mint",
    "productName": "KILLA Exclusive Blue Mint",
    "brandId": "killa",
    "series": "Exclusive",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blue Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 13.2,
      "nicotinePerUnit": 13.2,
      "nicotinePerGram": 16.5,
      "nicotineStrength": "13.2 mg per pouch (16.5 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 800,
      "netWeightG": 16,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "13.2 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 13.2 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "killa-exclusive-blue-mint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/killa-exclusive-blue-mint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "killa-exclusive-blue-mint-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "killa-exclusive-double-mint",
    "slug": "killa-exclusive-double-mint",
    "productName": "KILLA Exclusive Double Mint",
    "brandId": "killa",
    "series": "Exclusive",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Double Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 13.2,
      "nicotinePerUnit": 13.2,
      "nicotinePerGram": 16.5,
      "nicotineStrength": "13.2 mg per pouch (16.5 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 800,
      "netWeightG": 16,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "13.2 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 13.2 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "killa-exclusive-double-mint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/killa-exclusive-double-mint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "killa-exclusive-double-mint-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "killa-grape-ice",
    "slug": "killa-grape-ice",
    "productName": "KILLA Grape Ice",
    "brandId": "killa",
    "series": "Core",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape Ice",
      "category": "fruit-mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 12.8,
      "nicotinePerUnit": 12.8,
      "nicotinePerGram": 16,
      "nicotineStrength": "12.8 mg per pouch (16 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 800,
      "netWeightG": 16,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "12.8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 12.8 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "killa-grape-ice-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/killa-grape-ice/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "killa-grape-ice-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "killa-mango-ice",
    "slug": "killa-mango-ice",
    "productName": "KILLA Mango Ice",
    "brandId": "killa",
    "series": "Core",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mango Ice",
      "category": "fruit-mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 12.8,
      "nicotinePerUnit": 12.8,
      "nicotinePerGram": 16,
      "nicotineStrength": "12.8 mg per pouch (16 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 800,
      "netWeightG": 16,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "12.8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 12.8 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "killa-mango-ice-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/killa-mango-ice/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "killa-mango-ice-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "killa-spearmint",
    "slug": "killa-spearmint",
    "productName": "KILLA Spearmint",
    "brandId": "killa",
    "series": "Core",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Spearmint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 12.8,
      "nicotinePerUnit": 12.8,
      "nicotinePerGram": 16,
      "nicotineStrength": "12.8 mg per pouch (16 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 800,
      "netWeightG": 16,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "12.8 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 12.8 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "killa-spearmint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/killa-spearmint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "killa-spearmint-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "loop-habanero-mint-strong",
    "slug": "loop-habanero-mint-strong",
    "productName": "LOOP Habanero Mint Strong",
    "brandId": "loop",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Habanero Mint",
      "category": "spice"
    },
    "nicotine": {
      "nicotineStrengthMg": 9.4,
      "nicotinePerUnit": 9.4,
      "nicotineStrength": "9.4 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "localizedShortDescription": {
      "en": "9.4 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 9.4 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "loop-habanero-mint-strong-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/loop-habanero-mint-strong/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "noto-spice-series-ginger",
    "slug": "noto-spice-series-ginger",
    "productName": "NOTO Spice Series Ginger",
    "brandId": "noto",
    "series": "Spice",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Ginger",
      "category": "spice"
    },
    "nicotine": {
      "nicotineStrengthMg": 11.2,
      "nicotinePerUnit": 11.2,
      "nicotineStrength": "11.2 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.noto-allwhite.se/",
    "localizedShortDescription": {
      "en": "11.2 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 11.2 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "noto-spice-series-ginger-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/noto-spice-series-ginger/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "noto-tea-series-bergamia",
    "slug": "noto-tea-series-bergamia",
    "productName": "NOTO Tea Series Bergamia",
    "brandId": "noto",
    "series": "Tea",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Bergamia",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 8.4,
      "nicotinePerUnit": 8.4,
      "nicotineStrength": "8.4 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.noto-allwhite.se/",
    "localizedShortDescription": {
      "en": "8.4 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 8.4 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "noto-tea-series-bergamia-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/noto-tea-series-bergamia/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "noto-tea-series-jasmine",
    "slug": "noto-tea-series-jasmine",
    "productName": "NOTO Tea Series Jasmine",
    "brandId": "noto",
    "series": "Tea",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Jasmine",
      "category": "tea"
    },
    "nicotine": {
      "nicotineStrengthMg": 5.6,
      "nicotinePerUnit": 5.6,
      "nicotineStrength": "5.6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.noto-allwhite.se/",
    "localizedShortDescription": {
      "en": "5.6 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 5.6 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "noto-tea-series-jasmine-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/noto-tea-series-jasmine/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "noto-wood-series-pine",
    "slug": "noto-wood-series-pine",
    "productName": "NOTO Wood Series Pine",
    "brandId": "noto",
    "series": "Wood",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Pine",
      "category": "specialty"
    },
    "nicotine": {
      "nicotineStrengthMg": 8.4,
      "nicotinePerUnit": 8.4,
      "nicotineStrength": "8.4 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.noto-allwhite.se/",
    "localizedShortDescription": {
      "en": "8.4 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 8.4 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "noto-wood-series-pine-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/noto-wood-series-pine/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "odens-cold-extreme-white-dry-portion",
    "slug": "odens-cold-extreme-white-dry-portion",
    "productName": "Oden’s Cold Extreme White Dry Portion",
    "brandId": "odens",
    "series": "Extreme White Dry",
    "categoryId": "oral-smokeless-tobacco",
    "formatId": "pouch",
    "subcategory": "Swedish Snus",
    "manufacturerId": "swedish-smokeless-solutions",
    "parentCompany": "Swedish Smokeless Solutions AB (formerly GN Tobacco)",
    "countryOfOrigin": "Sweden",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": true,
    "tobaccoFree": false,
    "flavor": {
      "name": "Extreme Cold Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 17.6,
      "nicotinePerUnit": 17.6,
      "nicotineSource": "tobacco-material",
      "nicotineStrength": "17.6 mg per portion"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "tobacco-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "White Dry Portion"
    },
    "officialWebsite": "https://swedishsmokeless.com/",
    "localizedShortDescription": {
      "en": "Traditional Swedish tobacco snus (17.6 mg nicotine per portion; 20 portions per can).",
      "zh": "传统瑞典烟草型口含烟（Snus），每袋含尼古丁 17.6 毫克，每罐 20 袋。"
    },
    "sources": [
      {
        "id": "odens-cold-extreme-white-dry-portion-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/odens-cold-extreme-white-dry-portion/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "odens-cold-extreme-white-dry-portion-mfg",
        "sourceName": "Swedish Smokeless Solutions AB contact & company disclosure",
        "sourceUrl": "https://swedishsmokeless.com/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "odens-cold-portion",
    "slug": "odens-cold-portion",
    "productName": "Oden’s Cold Portion",
    "brandId": "odens",
    "series": "Cold Portion",
    "categoryId": "oral-smokeless-tobacco",
    "formatId": "pouch",
    "subcategory": "Swedish Snus",
    "manufacturerId": "swedish-smokeless-solutions",
    "parentCompany": "Swedish Smokeless Solutions AB (formerly GN Tobacco)",
    "countryOfOrigin": "Sweden",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": true,
    "tobaccoFree": false,
    "flavor": {
      "name": "Cool Swedish Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 8.1,
      "nicotinePerUnit": 8.1,
      "nicotineSource": "tobacco-material",
      "nicotineStrength": "8.1 mg per portion"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "tobacco-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Cold Portion"
    },
    "officialWebsite": "https://swedishsmokeless.com/",
    "localizedShortDescription": {
      "en": "Traditional Swedish tobacco snus (8.1 mg nicotine per portion; 20 portions per can).",
      "zh": "传统瑞典烟草型口含烟（Snus），每袋含尼古丁 8.1 毫克，每罐 20 袋。"
    },
    "sources": [
      {
        "id": "odens-cold-portion-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/odens-cold-portion/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "odens-cold-portion-mfg",
        "sourceName": "Swedish Smokeless Solutions AB contact & company disclosure",
        "sourceUrl": "https://swedishsmokeless.com/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "odens-no-3-white-portion",
    "slug": "odens-no-3-white-portion",
    "productName": "Oden’s No 3 White Portion",
    "brandId": "odens",
    "series": "White Portion",
    "categoryId": "oral-smokeless-tobacco",
    "formatId": "pouch",
    "subcategory": "Swedish Snus",
    "manufacturerId": "swedish-smokeless-solutions",
    "parentCompany": "Swedish Smokeless Solutions AB (formerly GN Tobacco)",
    "countryOfOrigin": "Sweden",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": true,
    "tobaccoFree": false,
    "flavor": {
      "name": "Mild Traditional Tobacco",
      "category": "tobacco flavor"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineSource": "tobacco-material",
      "nicotineStrength": "9 mg per portion"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "tobacco-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "White Portion"
    },
    "officialWebsite": "https://swedishsmokeless.com/",
    "localizedShortDescription": {
      "en": "Traditional Swedish tobacco snus (9 mg nicotine per portion; 20 portions per can).",
      "zh": "传统瑞典烟草型口含烟（Snus），每袋含尼古丁 9 毫克，每罐 20 袋。"
    },
    "sources": [
      {
        "id": "odens-no-3-white-portion-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/odens-no-3-white-portion/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "odens-no-3-white-portion-mfg",
        "sourceName": "Swedish Smokeless Solutions AB contact & company disclosure",
        "sourceUrl": "https://swedishsmokeless.com/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "odens-original-portion",
    "slug": "odens-original-portion",
    "productName": "Oden’s Original Portion",
    "brandId": "odens",
    "series": "Original Portion",
    "categoryId": "oral-smokeless-tobacco",
    "formatId": "pouch",
    "subcategory": "Swedish Snus",
    "manufacturerId": "swedish-smokeless-solutions",
    "parentCompany": "Swedish Smokeless Solutions AB (formerly GN Tobacco)",
    "countryOfOrigin": "Sweden",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": true,
    "tobaccoFree": false,
    "flavor": {
      "name": "Rich Swedish Tobacco",
      "category": "tobacco flavor"
    },
    "nicotine": {
      "nicotineStrengthMg": 8.1,
      "nicotinePerUnit": 8.1,
      "nicotineSource": "tobacco-material",
      "nicotineStrength": "8.1 mg per portion"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "tobacco-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Original Portion"
    },
    "officialWebsite": "https://swedishsmokeless.com/",
    "localizedShortDescription": {
      "en": "Traditional Swedish tobacco snus (8.1 mg nicotine per portion; 20 portions per can).",
      "zh": "传统瑞典烟草型口含烟（Snus），每袋含尼古丁 8.1 毫克，每罐 20 袋。"
    },
    "sources": [
      {
        "id": "odens-original-portion-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/odens-original-portion/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "odens-original-portion-mfg",
        "sourceName": "Swedish Smokeless Solutions AB contact & company disclosure",
        "sourceUrl": "https://swedishsmokeless.com/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "one-bla-goteborgs-rape",
    "slug": "one-bla-goteborgs-rape",
    "productName": "ONE Blå Göteborgs Rapé",
    "brandId": "one",
    "series": "ONE",
    "categoryId": "oral-smokeless-tobacco",
    "formatId": "pouch",
    "subcategory": "Swedish Snus",
    "manufacturerId": "swedish-match-ab",
    "parentCompany": "Philip Morris International (PMI)",
    "countryOfOrigin": "Sweden",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": true,
    "tobaccoFree": false,
    "flavor": {
      "name": "Scandinavian Floral & Bergamot",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 13,
      "nicotinePerUnit": 13,
      "nicotineSource": "tobacco-material",
      "nicotineStrength": "13 mg per portion"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "tobacco-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://www.swedishmatch.se/",
    "localizedShortDescription": {
      "en": "Traditional Swedish tobacco snus (13 mg nicotine per portion; 20 portions per can).",
      "zh": "传统瑞典烟草型口含烟（Snus），每袋含尼古丁 13 毫克，每罐 20 袋。"
    },
    "sources": [
      {
        "id": "one-bla-goteborgs-rape-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/one-bla-goteborgs-rape/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "one-bla-goteborgs-rape-mfg",
        "sourceName": "Swedish Match AB official business page",
        "sourceUrl": "https://www.swedishmatch.com/Our-business/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "pablo-exclusive-blue-mint",
    "slug": "pablo-exclusive-blue-mint",
    "productName": "PABLO Exclusive Blue Mint",
    "brandId": "pablo",
    "series": "Exclusive",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blue Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 30,
      "nicotinePerUnit": 30,
      "nicotinePerGram": 50,
      "nicotineStrength": "30 mg per pouch (50 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "30 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 30 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "pablo-exclusive-blue-mint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/pablo-exclusive-blue-mint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "pablo-exclusive-blue-mint-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "pablo-exclusive-frosted-ice",
    "slug": "pablo-exclusive-frosted-ice",
    "productName": "PABLO Exclusive Frosted Ice",
    "brandId": "pablo",
    "series": "Exclusive",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Frosted Ice",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 30,
      "nicotinePerUnit": 30,
      "nicotinePerGram": 50,
      "nicotineStrength": "30 mg per pouch (50 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "30 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 30 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "pablo-exclusive-frosted-ice-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/pablo-exclusive-frosted-ice/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "pablo-exclusive-frosted-ice-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "pablo-exclusive-frosted-mint",
    "slug": "pablo-exclusive-frosted-mint",
    "productName": "PABLO Exclusive Frosted Mint",
    "brandId": "pablo",
    "series": "Exclusive",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Frosted Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 30,
      "nicotinePerUnit": 30,
      "nicotinePerGram": 50,
      "nicotineStrength": "30 mg per pouch (50 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "30 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 30 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "pablo-exclusive-frosted-mint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/pablo-exclusive-frosted-mint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "pablo-exclusive-frosted-mint-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "pablo-exclusive-grape-ice",
    "slug": "pablo-exclusive-grape-ice",
    "productName": "PABLO Exclusive Grape Ice",
    "brandId": "pablo",
    "series": "Exclusive",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape Ice",
      "category": "fruit-mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 30,
      "nicotinePerUnit": 30,
      "nicotinePerGram": 50,
      "nicotineStrength": "30 mg per pouch (50 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "30 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 30 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "pablo-exclusive-grape-ice-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/pablo-exclusive-grape-ice/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "pablo-exclusive-grape-ice-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "pablo-exclusive-green-mint",
    "slug": "pablo-exclusive-green-mint",
    "productName": "PABLO Exclusive Green Mint",
    "brandId": "pablo",
    "series": "Exclusive",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Green Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 30,
      "nicotinePerUnit": 30,
      "nicotinePerGram": 50,
      "nicotineStrength": "30 mg per pouch (50 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "30 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 30 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "pablo-exclusive-green-mint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/pablo-exclusive-green-mint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "pablo-exclusive-green-mint-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "pablo-exclusive-lemonade",
    "slug": "pablo-exclusive-lemonade",
    "productName": "PABLO Exclusive Lemonade",
    "brandId": "pablo",
    "series": "Exclusive",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Lemonade",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 30,
      "nicotinePerUnit": 30,
      "nicotinePerGram": 50,
      "nicotineStrength": "30 mg per pouch (50 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "30 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 30 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "pablo-exclusive-lemonade-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/pablo-exclusive-lemonade/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "pablo-exclusive-lemonade-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "pablo-exclusive-mango-ice",
    "slug": "pablo-exclusive-mango-ice",
    "productName": "PABLO Exclusive Mango Ice",
    "brandId": "pablo",
    "series": "Exclusive",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mango Ice",
      "category": "fruit-mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 30,
      "nicotinePerUnit": 30,
      "nicotinePerGram": 50,
      "nicotineStrength": "30 mg per pouch (50 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "30 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 30 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "pablo-exclusive-mango-ice-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/pablo-exclusive-mango-ice/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "pablo-exclusive-mango-ice-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "pablo-exclusive-strawberry-watermelon",
    "slug": "pablo-exclusive-strawberry-watermelon",
    "productName": "PABLO Exclusive Strawberry Watermelon",
    "brandId": "pablo",
    "series": "Exclusive",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Strawberry Watermelon",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 30,
      "nicotinePerUnit": 30,
      "nicotinePerGram": 50,
      "nicotineStrength": "30 mg per pouch (50 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 600,
      "netWeightG": 12,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "30 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 30 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "pablo-exclusive-strawberry-watermelon-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/pablo-exclusive-strawberry-watermelon/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "pablo-exclusive-strawberry-watermelon-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "pablo-gold-edition-blue-raspberry",
    "slug": "pablo-gold-edition-blue-raspberry",
    "productName": "PABLO Gold Edition Blue Raspberry",
    "brandId": "pablo",
    "series": "Gold Edition",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blue Raspberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 17,
      "nicotinePerUnit": 17,
      "nicotinePerGram": 24.3,
      "nicotineStrength": "17 mg per pouch (24.3 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 700,
      "netWeightG": 14,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "17 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 17 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "pablo-gold-edition-blue-raspberry-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/pablo-gold-edition-blue-raspberry/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "pablo-gold-edition-blue-raspberry-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "pablo-gold-edition-frosted-ice",
    "slug": "pablo-gold-edition-frosted-ice",
    "productName": "PABLO Gold Edition Frosted Ice",
    "brandId": "pablo",
    "series": "Gold Edition",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Frosted Ice",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 17,
      "nicotinePerUnit": 17,
      "nicotinePerGram": 24.3,
      "nicotineStrength": "17 mg per pouch (24.3 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 700,
      "netWeightG": 14,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "17 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 17 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "pablo-gold-edition-frosted-ice-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/pablo-gold-edition-frosted-ice/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "pablo-gold-edition-frosted-ice-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "pablo-gold-edition-frosted-mint",
    "slug": "pablo-gold-edition-frosted-mint",
    "productName": "PABLO Gold Edition Frosted Mint",
    "brandId": "pablo",
    "series": "Gold Edition",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Frosted Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 17,
      "nicotinePerUnit": 17,
      "nicotinePerGram": 24.3,
      "nicotineStrength": "17 mg per pouch (24.3 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 700,
      "netWeightG": 14,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "17 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 17 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "pablo-gold-edition-frosted-mint-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/pablo-gold-edition-frosted-mint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "pablo-gold-edition-frosted-mint-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "pablo-gold-edition-grape-ice",
    "slug": "pablo-gold-edition-grape-ice",
    "productName": "PABLO Gold Edition Grape Ice",
    "brandId": "pablo",
    "series": "Gold Edition",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Grape Ice",
      "category": "fruit-mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 17,
      "nicotinePerUnit": 17,
      "nicotinePerGram": 24.3,
      "nicotineStrength": "17 mg per pouch (24.3 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 700,
      "netWeightG": 14,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "17 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 17 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "pablo-gold-edition-grape-ice-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/pablo-gold-edition-grape-ice/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "pablo-gold-edition-grape-ice-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "pablo-gold-edition-tropical-punch",
    "slug": "pablo-gold-edition-tropical-punch",
    "productName": "PABLO Gold Edition Tropical Punch",
    "brandId": "pablo",
    "series": "Gold Edition",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Tropical Punch",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 17,
      "nicotinePerUnit": 17,
      "nicotinePerGram": 24.3,
      "nicotineStrength": "17 mg per pouch (24.3 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 700,
      "netWeightG": 14,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "17 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 17 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "pablo-gold-edition-tropical-punch-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/pablo-gold-edition-tropical-punch/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "pablo-gold-edition-tropical-punch-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "pablo-ice-cold-danger-strong-24mg",
    "slug": "pablo-ice-cold-danger-strong-24mg",
    "productName": "PABLO Ice Cold Danger Strong 24 mg",
    "brandId": "pablo",
    "series": "Danger Strong",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Ice Cold",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 24,
      "nicotinePerUnit": 24,
      "nicotinePerGram": 30,
      "nicotineStrength": "24 mg per pouch (30 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 800,
      "netWeightG": 16,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "24 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 24 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "pablo-ice-cold-danger-strong-24mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/pablo-ice-cold-danger-strong-24mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "pablo-ice-cold-danger-strong-24mg-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "pablo-ice-cold-danger-strong-35mg",
    "slug": "pablo-ice-cold-danger-strong-35mg",
    "productName": "PABLO Ice Cold Danger Strong 35 mg",
    "brandId": "pablo",
    "series": "Danger Strong",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Ice Cold",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 35,
      "nicotinePerUnit": 35,
      "nicotinePerGram": 50,
      "nicotineStrength": "35 mg per pouch (50 mg/g)"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "portionWeightMg": 700,
      "netWeightG": 14,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://ngptobacco.dk/our-brands-and-innovations/",
    "localizedShortDescription": {
      "en": "35 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 35 毫克，细长型；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "pablo-ice-cold-danger-strong-35mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/pablo-ice-cold-danger-strong-35mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "pablo-ice-cold-danger-strong-35mg-mfg",
        "sourceName": "N.G.P Tobacco ApS brand overview",
        "sourceUrl": "https://ngptobacco.dk/our-brands-and-innovations/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "siberia-black-white-dry-portion",
    "slug": "siberia-black-white-dry-portion",
    "productName": "SIBERIA Black White Dry Portion",
    "brandId": "siberia",
    "series": "Black White Dry",
    "categoryId": "oral-smokeless-tobacco",
    "formatId": "pouch",
    "subcategory": "Swedish Snus",
    "manufacturerId": "swedish-smokeless-solutions",
    "parentCompany": "Swedish Smokeless Solutions AB (formerly GN Tobacco)",
    "countryOfOrigin": "Sweden",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": true,
    "tobaccoFree": false,
    "flavor": {
      "name": "Black White Dry",
      "category": "tobacco flavor"
    },
    "nicotine": {
      "nicotineStrengthMg": 43,
      "nicotinePerUnit": 43,
      "nicotineSource": "tobacco-material",
      "nicotineStrength": "43 mg per portion"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "tobacco-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim White Dry"
    },
    "officialWebsite": "https://swedishsmokeless.com/",
    "localizedShortDescription": {
      "en": "Traditional Swedish tobacco snus (43 mg nicotine per portion; 20 portions per can).",
      "zh": "传统瑞典烟草型口含烟（Snus），每袋含尼古丁 43 毫克，每罐 20 袋。"
    },
    "sources": [
      {
        "id": "siberia-black-white-dry-portion-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/siberia-black-white-dry-portion/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "siberia-black-white-dry-portion-mfg",
        "sourceName": "Swedish Smokeless Solutions AB contact & company disclosure",
        "sourceUrl": "https://swedishsmokeless.com/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "siberia-blue-portion-white",
    "slug": "siberia-blue-portion-white",
    "productName": "SIBERIA Blue Portion White",
    "brandId": "siberia",
    "series": "Blue Portion White",
    "categoryId": "oral-smokeless-tobacco",
    "formatId": "pouch",
    "subcategory": "Swedish Snus",
    "manufacturerId": "swedish-smokeless-solutions",
    "parentCompany": "Swedish Smokeless Solutions AB (formerly GN Tobacco)",
    "countryOfOrigin": "Sweden",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": true,
    "tobaccoFree": false,
    "flavor": {
      "name": "Blue Portion White",
      "category": "tobacco flavor"
    },
    "nicotine": {
      "nicotineStrengthMg": 24,
      "nicotinePerUnit": 24,
      "nicotineSource": "tobacco-material",
      "nicotineStrength": "24 mg per portion"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "tobacco-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "White Portion"
    },
    "officialWebsite": "https://swedishsmokeless.com/",
    "localizedShortDescription": {
      "en": "Traditional Swedish tobacco snus (24 mg nicotine per portion; 20 portions per can).",
      "zh": "传统瑞典烟草型口含烟（Snus），每袋含尼古丁 24 毫克，每罐 20 袋。"
    },
    "sources": [
      {
        "id": "siberia-blue-portion-white-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/siberia-blue-portion-white/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "siberia-blue-portion-white-mfg",
        "sourceName": "Swedish Smokeless Solutions AB contact & company disclosure",
        "sourceUrl": "https://swedishsmokeless.com/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "siberia-brown-slim-portion",
    "slug": "siberia-brown-slim-portion",
    "productName": "SIBERIA Brown Slim Portion",
    "brandId": "siberia",
    "series": "Brown Slim Portion",
    "categoryId": "oral-smokeless-tobacco",
    "formatId": "pouch",
    "subcategory": "Swedish Snus",
    "manufacturerId": "swedish-smokeless-solutions",
    "parentCompany": "Swedish Smokeless Solutions AB (formerly GN Tobacco)",
    "countryOfOrigin": "Sweden",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": true,
    "tobaccoFree": false,
    "flavor": {
      "name": "Brown Slim Portion",
      "category": "tobacco flavor"
    },
    "nicotine": {
      "nicotineStrengthMg": 43,
      "nicotinePerUnit": 43,
      "nicotineSource": "tobacco-material",
      "nicotineStrength": "43 mg per portion"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "tobacco-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim"
    },
    "officialWebsite": "https://swedishsmokeless.com/",
    "localizedShortDescription": {
      "en": "Traditional Swedish tobacco snus (43 mg nicotine per portion; 20 portions per can).",
      "zh": "传统瑞典烟草型口含烟（Snus），每袋含尼古丁 43 毫克，每罐 20 袋。"
    },
    "sources": [
      {
        "id": "siberia-brown-slim-portion-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/siberia-brown-slim-portion/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "siberia-brown-slim-portion-mfg",
        "sourceName": "Swedish Smokeless Solutions AB contact & company disclosure",
        "sourceUrl": "https://swedishsmokeless.com/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "siberia-red-white-dry-portion",
    "slug": "siberia-red-white-dry-portion",
    "productName": "SIBERIA Red White Dry Portion",
    "brandId": "siberia",
    "series": "Red White Dry Slim",
    "categoryId": "oral-smokeless-tobacco",
    "formatId": "pouch",
    "subcategory": "Swedish Snus",
    "manufacturerId": "swedish-smokeless-solutions",
    "parentCompany": "Swedish Smokeless Solutions AB (formerly GN Tobacco)",
    "countryOfOrigin": "Sweden",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": true,
    "tobaccoFree": false,
    "flavor": {
      "name": "Red White Dry Slim",
      "category": "tobacco flavor"
    },
    "nicotine": {
      "nicotineStrengthMg": 34.4,
      "nicotinePerUnit": 34.4,
      "nicotineSource": "tobacco-material",
      "nicotineStrength": "34.4 mg per portion"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "tobacco-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim White Dry"
    },
    "officialWebsite": "https://swedishsmokeless.com/",
    "localizedShortDescription": {
      "en": "Traditional Swedish tobacco snus (34.4 mg nicotine per portion; 20 portions per can).",
      "zh": "传统瑞典烟草型口含烟（Snus），每袋含尼古丁 34.4 毫克，每罐 20 袋。"
    },
    "sources": [
      {
        "id": "siberia-red-white-dry-portion-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/siberia-red-white-dry-portion/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "siberia-red-white-dry-portion-mfg",
        "sourceName": "Swedish Smokeless Solutions AB contact & company disclosure",
        "sourceUrl": "https://swedishsmokeless.com/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-blue-raspberry-eu",
    "slug": "velo-blue-raspberry-eu",
    "productName": "VELO Blue Raspberry (EU Edition)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blue Raspberry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 10,
      "nicotinePerUnit": 10,
      "nicotineStrength": "10 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim",
      "portionsPerCan": 20
    },
    "localizedShortDescription": {
      "en": "10 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 10 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "velo-blue-raspberry-eu-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-blue-raspberry/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-blushy-berry-9mg-japan-label",
    "slug": "velo-blushy-berry-9mg-japan-label",
    "productName": "VELO Blushy Berry 9 mg (Japan Label)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "japan"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Blushy Berry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim"
    },
    "localizedShortDescription": {
      "en": "9 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 9 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "velo-blushy-berry-9mg-japan-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-blushy-berry-9mg-japan-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-breeze-mango-4mg-japan-label",
    "slug": "velo-breeze-mango-4mg-japan-label",
    "productName": "VELO Breeze Mango 4 mg (Japan Label)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "japan"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Breeze Mango",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 4,
      "nicotinePerUnit": 4,
      "nicotineStrength": "4 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim"
    },
    "localizedShortDescription": {
      "en": "4 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 4 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "velo-breeze-mango-4mg-japan-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-breeze-mango-4mg-japan-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-crispy-peppermint-mini-eu",
    "slug": "velo-crispy-peppermint-mini-eu",
    "productName": "VELO Crispy Peppermint Mini (EU Edition)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Crispy Peppermint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 8,
      "nicotinePerUnit": 8,
      "nicotineStrength": "8 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini",
      "portionsPerCan": 20
    },
    "localizedShortDescription": {
      "en": "8 mg nicotine per mini pouch.",
      "zh": "每袋含尼古丁 8 毫克（Mini 规格）。"
    },
    "sources": [
      {
        "id": "velo-crispy-peppermint-mini-eu-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-crispy-peppermint-mini/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-green-spearmint-eu",
    "slug": "velo-green-spearmint-eu",
    "productName": "VELO Green Spearmint (EU Edition)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Green Spearmint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim",
      "portionsPerCan": 20
    },
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 6 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "velo-green-spearmint-eu-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-green-spearmint/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-groove-grape-4mg-japan-label",
    "slug": "velo-groove-grape-4mg-japan-label",
    "productName": "VELO Groove Grape 4 mg (Japan Label)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "japan"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Groove Grape",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 4,
      "nicotinePerUnit": 4,
      "nicotineStrength": "4 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim"
    },
    "localizedShortDescription": {
      "en": "4 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 4 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "velo-groove-grape-4mg-japan-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-groove-grape-4mg-japan-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-icy-berries-4mg-japan-label",
    "slug": "velo-icy-berries-4mg-japan-label",
    "productName": "VELO Icy Berries 4 mg (Japan Label)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "japan"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Icy Berries",
      "category": "fruit-mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 4,
      "nicotinePerUnit": 4,
      "nicotineStrength": "4 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim"
    },
    "localizedShortDescription": {
      "en": "4 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 4 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "velo-icy-berries-4mg-japan-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-icy-berries-4mg-japan-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-icy-berry-eu",
    "slug": "velo-icy-berry-eu",
    "productName": "VELO Icy Berry (EU Edition)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Icy Berry",
      "category": "fruit-mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 8,
      "nicotinePerUnit": 8,
      "nicotineStrength": "8 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim",
      "portionsPerCan": 20
    },
    "localizedShortDescription": {
      "en": "8 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 8 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "velo-icy-berry-eu-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-icy-berry/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-icy-cherry-eu",
    "slug": "velo-icy-cherry-eu",
    "productName": "VELO Icy Cherry (EU Edition)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Icy Cherry",
      "category": "fruit-mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 10,
      "nicotinePerUnit": 10,
      "nicotineStrength": "10 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim",
      "portionsPerCan": 20
    },
    "localizedShortDescription": {
      "en": "10 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 10 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "velo-icy-cherry-eu-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-icy-cherry/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-mighty-peppermint-6mg-japan-label",
    "slug": "velo-mighty-peppermint-6mg-japan-label",
    "productName": "VELO Mighty Peppermint 6 mg (Japan Label)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "japan"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mighty Peppermint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim"
    },
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 6 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "velo-mighty-peppermint-6mg-japan-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-mighty-peppermint-6mg-japan-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-mighty-peppermint-9mg-japan-label",
    "slug": "velo-mighty-peppermint-9mg-japan-label",
    "productName": "VELO Mighty Peppermint 9 mg (Japan Label)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "japan"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Mighty Peppermint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim"
    },
    "localizedShortDescription": {
      "en": "9 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 9 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "velo-mighty-peppermint-9mg-japan-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-mighty-peppermint-9mg-japan-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-orange-spark-eu",
    "slug": "velo-orange-spark-eu",
    "productName": "VELO Orange Spark (EU Edition)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Orange Spark",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 11,
      "nicotinePerUnit": 11,
      "nicotineStrength": "11 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim",
      "portionsPerCan": 20
    },
    "localizedShortDescription": {
      "en": "11 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 11 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "velo-orange-spark-eu-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-orange-spark/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-purple-grape-eu",
    "slug": "velo-purple-grape-eu",
    "productName": "VELO Purple Grape (EU Edition)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Purple Grape",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 10,
      "nicotinePerUnit": 10,
      "nicotineStrength": "10 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim",
      "portionsPerCan": 20
    },
    "localizedShortDescription": {
      "en": "10 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 10 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "velo-purple-grape-eu-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-purple-grape/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-simply-spearmint-mini-eu",
    "slug": "velo-simply-spearmint-mini-eu",
    "productName": "VELO Simply Spearmint Mini (EU Edition)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Simply Spearmint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 4,
      "nicotinePerUnit": 4,
      "nicotineStrength": "4 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini",
      "portionsPerCan": 20
    },
    "localizedShortDescription": {
      "en": "4 mg nicotine per mini pouch.",
      "zh": "每袋含尼古丁 4 毫克（Mini 规格）。"
    },
    "sources": [
      {
        "id": "velo-simply-spearmint-mini-eu-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-simply-spearmint-mini/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-sniffy-spearmint-6mg-japan-label",
    "slug": "velo-sniffy-spearmint-6mg-japan-label",
    "productName": "VELO Sniffy Spearmint 6 mg (Japan Label)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "japan"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Sniffy Spearmint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim"
    },
    "localizedShortDescription": {
      "en": "6 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 6 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "velo-sniffy-spearmint-6mg-japan-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-sniffy-spearmint-6mg-japan-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-sniffy-spearmint-9mg-japan-label",
    "slug": "velo-sniffy-spearmint-9mg-japan-label",
    "productName": "VELO Sniffy Spearmint 9 mg (Japan Label)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "japan"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Sniffy Spearmint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim"
    },
    "localizedShortDescription": {
      "en": "9 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 9 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "velo-sniffy-spearmint-9mg-japan-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-sniffy-spearmint-9mg-japan-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-sweet-papaya-mclaren-edition-eu",
    "slug": "velo-sweet-papaya-mclaren-edition-eu",
    "productName": "VELO Sweet Papaya McLaren Edition (EU Edition)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Sweet Papaya",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 10.9,
      "nicotinePerUnit": 10.9,
      "nicotineStrength": "10.9 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim",
      "portionsPerCan": 20
    },
    "localizedShortDescription": {
      "en": "10.9 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 10.9 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "velo-sweet-papaya-mclaren-edition-eu-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-sweet-papaya-mclaren-edition/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "velo-tropical-mango-14mg-eu",
    "slug": "velo-tropical-mango-14mg-eu",
    "productName": "VELO Tropical Mango 14 mg (EU Edition)",
    "brandId": "velo",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Tropical Mango",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 14,
      "nicotinePerUnit": 14,
      "nicotineStrength": "14 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim",
      "portionsPerCan": 20
    },
    "localizedShortDescription": {
      "en": "14 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 14 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "velo-tropical-mango-14mg-eu-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/velo-tropical-mango-14mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "xr-general-slim-white",
    "slug": "xr-general-slim-white",
    "productName": "XR General Slim White",
    "brandId": "general",
    "series": "XR",
    "categoryId": "oral-smokeless-tobacco",
    "formatId": "pouch",
    "subcategory": "Swedish Snus",
    "manufacturerId": "swedish-match-ab",
    "parentCompany": "Philip Morris International (PMI)",
    "countryOfOrigin": "Sweden",
    "markets": [],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": true,
    "tobaccoFree": false,
    "flavor": {
      "name": "Classic General Tobacco",
      "category": "tobacco flavor"
    },
    "nicotine": {
      "nicotineStrengthMg": 10.8,
      "nicotinePerUnit": 10.8,
      "nicotineSource": "tobacco-material",
      "nicotineStrength": "10.8 mg per portion"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "tobacco-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "portionsPerCan": 20,
      "pouchSize": "Slim White"
    },
    "officialWebsite": "https://www.swedishmatch.se/",
    "localizedShortDescription": {
      "en": "Traditional Swedish tobacco snus (10.8 mg nicotine per portion; 20 portions per can).",
      "zh": "传统瑞典烟草型口含烟（Snus），每袋含尼古丁 10.8 毫克，每罐 20 袋。"
    },
    "sources": [
      {
        "id": "xr-general-slim-white-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/xr-general-slim-white/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      },
      {
        "id": "xr-general-slim-white-mfg",
        "sourceName": "Swedish Match AB official business page",
        "sourceUrl": "https://www.swedishmatch.com/Our-business/",
        "sourceType": "manufacturer",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-apple-mint-mini-dry-3mg-sweden-label",
    "slug": "zyn-apple-mint-mini-dry-3mg-sweden-label",
    "productName": "ZYN Apple Mint Mini Dry 3 mg (Sweden Label)",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "sweden"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Apple Mint",
      "category": "fruit-mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry",
      "portionsPerCan": 20
    },
    "localizedShortDescription": {
      "en": "3 mg nicotine per mini dry pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 3 毫克（Mini Dry 规格）；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zyn-apple-mint-mini-dry-3mg-sweden-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-apple-mint-mini-dry-3mg-sweden-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-apple-mint-slim-9mg-sweden-label",
    "slug": "zyn-apple-mint-slim-9mg-sweden-label",
    "productName": "ZYN Apple Mint Slim 9 mg (Sweden Label)",
    "brandId": "zyn",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "sweden"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Apple Mint",
      "category": "fruit-mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim",
      "portionsPerCan": 20
    },
    "localizedShortDescription": {
      "en": "9 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 9 毫克（Slim 规格）；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zyn-apple-mint-slim-9mg-sweden-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-apple-mint-slim-9mg-sweden-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-black-cherry-mini-dry-6mg-sweden-label",
    "slug": "zyn-black-cherry-mini-dry-6mg-sweden-label",
    "productName": "ZYN Black Cherry Mini Dry 6 mg (Sweden Label)",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "sweden"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Black Cherry",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry",
      "portionsPerCan": 20
    },
    "localizedShortDescription": {
      "en": "6 mg nicotine per mini dry pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克（Mini Dry 规格）；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zyn-black-cherry-mini-dry-6mg-sweden-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-black-cherry-mini-dry-6mg-sweden-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-citrus-mini-dry-3mg-sweden-label",
    "slug": "zyn-citrus-mini-dry-3mg-sweden-label",
    "productName": "ZYN Citrus Mini Dry 3 mg (Sweden Label)",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "sweden"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Citrus",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry",
      "portionsPerCan": 20
    },
    "localizedShortDescription": {
      "en": "3 mg nicotine per mini dry pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 3 毫克（Mini Dry 规格）；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zyn-citrus-mini-dry-3mg-sweden-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-citrus-mini-dry-3mg-sweden-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-citrus-slim-9mg-sweden-label",
    "slug": "zyn-citrus-slim-9mg-sweden-label",
    "productName": "ZYN Citrus Slim 9 mg (Sweden Label)",
    "brandId": "zyn",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "sweden"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Citrus",
      "category": "citrus"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim",
      "portionsPerCan": 20
    },
    "localizedShortDescription": {
      "en": "9 mg nicotine per slim pouch; 20 pouches per can.",
      "zh": "每袋含尼古丁 9 毫克（Slim 规格）；每罐 20 袋。"
    },
    "sources": [
      {
        "id": "zyn-citrus-slim-9mg-sweden-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-citrus-slim-9mg-sweden-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-coffee-mini-dry-3mg-thai-label",
    "slug": "zyn-coffee-mini-dry-3mg-thai-label",
    "productName": "ZYN Coffee Mini Dry 3 mg (Thai Label)",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "thailand"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Coffee",
      "category": "coffee"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry"
    },
    "localizedShortDescription": {
      "en": "3 mg nicotine per mini dry pouch.",
      "zh": "每袋含尼古丁 3 毫克（Mini Dry 规格）。"
    },
    "sources": [
      {
        "id": "zyn-coffee-mini-dry-3mg-thai-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-coffee-mini-dry-3mg-thai-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-coffee-mini-dry-6mg-sweden-label",
    "slug": "zyn-coffee-mini-dry-6mg-sweden-label",
    "productName": "ZYN Coffee Mini Dry 6 mg (Sweden Label)",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "sweden"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Coffee",
      "category": "coffee"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry"
    },
    "localizedShortDescription": {
      "en": "6 mg nicotine per mini dry pouch.",
      "zh": "每袋含尼古丁 6 毫克（Mini Dry 规格）。"
    },
    "sources": [
      {
        "id": "zyn-coffee-mini-dry-6mg-sweden-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-coffee-mini-dry-6mg-sweden-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-cool-mint-medium-mini-dry-3mg-thai-label",
    "slug": "zyn-cool-mint-medium-mini-dry-3mg-thai-label",
    "productName": "ZYN Cool Mint Medium Mini Dry 3 mg (Thai Label)",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "thailand"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cool Mint Medium",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry"
    },
    "localizedShortDescription": {
      "en": "3 mg nicotine per mini dry pouch.",
      "zh": "每袋含尼古丁 3 毫克（Mini Dry 规格）。"
    },
    "sources": [
      {
        "id": "zyn-cool-mint-medium-mini-dry-3mg-thai-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-cool-mint-medium-mini-dry-3mg-thai-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-cool-mint-mini-dry-6mg-sweden-label",
    "slug": "zyn-cool-mint-mini-dry-6mg-sweden-label",
    "productName": "ZYN Cool Mint Mini Dry 6 mg (Sweden Label)",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "sweden"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cool Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry"
    },
    "localizedShortDescription": {
      "en": "6 mg nicotine per mini dry pouch.",
      "zh": "每袋含尼古丁 6 毫克（Mini Dry 规格）。"
    },
    "sources": [
      {
        "id": "zyn-cool-mint-mini-dry-6mg-sweden-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-cool-mint-mini-dry-6mg-sweden-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-cool-mint-slim-9mg-sweden-label",
    "slug": "zyn-cool-mint-slim-9mg-sweden-label",
    "productName": "ZYN Cool Mint Slim 9 mg (Sweden Label)",
    "brandId": "zyn",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "sweden"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cool Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 9,
      "nicotinePerUnit": 9,
      "nicotineStrength": "9 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim"
    },
    "localizedShortDescription": {
      "en": "9 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 9 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "zyn-cool-mint-slim-9mg-sweden-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-cool-mint-slim-9mg-sweden-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-cool-mint-strong-mini-dry-6mg-thai-label",
    "slug": "zyn-cool-mint-strong-mini-dry-6mg-thai-label",
    "productName": "ZYN Cool Mint Strong Mini Dry 6 mg (Thai Label)",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "thailand"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cool Mint Strong",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry"
    },
    "localizedShortDescription": {
      "en": "6 mg nicotine per mini dry pouch.",
      "zh": "每袋含尼古丁 6 毫克（Mini Dry 规格）。"
    },
    "sources": [
      {
        "id": "zyn-cool-mint-strong-mini-dry-6mg-thai-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-cool-mint-strong-mini-dry-6mg-thai-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-icy-blackcurrant-slim-13-5mg-sweden-label",
    "slug": "zyn-icy-blackcurrant-slim-13-5mg-sweden-label",
    "productName": "ZYN Icy Blackcurrant Slim 13.5 mg (Sweden Label)",
    "brandId": "zyn",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "sweden"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Icy Blackcurrant",
      "category": "fruit-mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 13.5,
      "nicotinePerUnit": 13.5,
      "nicotineStrength": "13.5 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim"
    },
    "localizedShortDescription": {
      "en": "13.5 mg nicotine per slim pouch.",
      "zh": "每袋含尼古丁 13.5 毫克（Slim 规格）。"
    },
    "sources": [
      {
        "id": "zyn-icy-blackcurrant-slim-13-5mg-sweden-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-icy-blackcurrant-slim-13-5mg-sweden-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-japan-apple-mint-low",
    "slug": "zyn-japan-apple-mint-low",
    "productName": "ZYN Japan Apple Mint Low",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "japan"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Apple Mint",
      "category": "fruit-mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry",
      "portionsPerCan": 12
    },
    "localizedShortDescription": {
      "en": "3 mg nicotine per mini dry pouch; 12 pouches per can.",
      "zh": "每袋含尼古丁 3 毫克（Mini Dry 规格）；每罐 12 袋。"
    },
    "sources": [
      {
        "id": "zyn-japan-apple-mint-low-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-japan-apple-mint-low/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-japan-apple-mint-medium",
    "slug": "zyn-japan-apple-mint-medium",
    "productName": "ZYN Japan Apple Mint Medium",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "japan"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Apple Mint",
      "category": "fruit-mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry",
      "portionsPerCan": 12
    },
    "localizedShortDescription": {
      "en": "6 mg nicotine per mini dry pouch; 12 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克（Mini Dry 规格）；每罐 12 袋。"
    },
    "sources": [
      {
        "id": "zyn-japan-apple-mint-medium-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-japan-apple-mint-medium/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-japan-cool-mint-low",
    "slug": "zyn-japan-cool-mint-low",
    "productName": "ZYN Japan Cool Mint Low",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "japan"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cool Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry",
      "portionsPerCan": 12
    },
    "localizedShortDescription": {
      "en": "3 mg nicotine per mini dry pouch; 12 pouches per can.",
      "zh": "每袋含尼古丁 3 毫克（Mini Dry 规格）；每罐 12 袋。"
    },
    "sources": [
      {
        "id": "zyn-japan-cool-mint-low-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-japan-cool-mint-low/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-japan-cool-mint-medium",
    "slug": "zyn-japan-cool-mint-medium",
    "productName": "ZYN Japan Cool Mint Medium",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "japan"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Cool Mint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry",
      "portionsPerCan": 12
    },
    "localizedShortDescription": {
      "en": "6 mg nicotine per mini dry pouch; 12 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克（Mini Dry 规格）；每罐 12 袋。"
    },
    "sources": [
      {
        "id": "zyn-japan-cool-mint-medium-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-japan-cool-mint-medium/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-japan-peach-low",
    "slug": "zyn-japan-peach-low",
    "productName": "ZYN Japan Peach Low",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "japan"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Peach",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry",
      "portionsPerCan": 12
    },
    "localizedShortDescription": {
      "en": "3 mg nicotine per mini dry pouch; 12 pouches per can.",
      "zh": "每袋含尼古丁 3 毫克（Mini Dry 规格）；每罐 12 袋。"
    },
    "sources": [
      {
        "id": "zyn-japan-peach-low-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-japan-peach-low/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-japan-peach-medium",
    "slug": "zyn-japan-peach-medium",
    "productName": "ZYN Japan Peach Medium",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "japan"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Peach",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry",
      "portionsPerCan": 12
    },
    "localizedShortDescription": {
      "en": "6 mg nicotine per mini dry pouch; 12 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克（Mini Dry 规格）；每罐 12 袋。"
    },
    "sources": [
      {
        "id": "zyn-japan-peach-medium-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-japan-peach-medium/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-japan-spearmint-low",
    "slug": "zyn-japan-spearmint-low",
    "productName": "ZYN Japan Spearmint Low",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "japan"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Spearmint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry",
      "portionsPerCan": 12
    },
    "localizedShortDescription": {
      "en": "3 mg nicotine per mini dry pouch; 12 pouches per can.",
      "zh": "每袋含尼古丁 3 毫克（Mini Dry 规格）；每罐 12 袋。"
    },
    "sources": [
      {
        "id": "zyn-japan-spearmint-low-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-japan-spearmint-low/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-japan-spearmint-medium",
    "slug": "zyn-japan-spearmint-medium",
    "productName": "ZYN Japan Spearmint Medium",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "japan"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Spearmint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 6,
      "nicotinePerUnit": 6,
      "nicotineStrength": "6 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry",
      "portionsPerCan": 12
    },
    "localizedShortDescription": {
      "en": "6 mg nicotine per mini dry pouch; 12 pouches per can.",
      "zh": "每袋含尼古丁 6 毫克（Mini Dry 规格）；每罐 12 袋。"
    },
    "sources": [
      {
        "id": "zyn-japan-spearmint-medium-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-japan-spearmint-medium/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-menthol-ice-slim-16-5mg-sweden-label",
    "slug": "zyn-menthol-ice-slim-16-5mg-sweden-label",
    "productName": "ZYN Menthol Ice Slim 16.5 mg (Sweden Label)",
    "brandId": "zyn",
    "series": "Slim",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "sweden"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Menthol Ice",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 16.5,
      "nicotinePerUnit": 16.5,
      "nicotineStrength": "16.5 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Slim",
      "portionsPerCan": 12
    },
    "localizedShortDescription": {
      "en": "16.5 mg nicotine per slim pouch; 12 pouches per can.",
      "zh": "每袋含尼古丁 16.5 毫克（Slim 规格）；每罐 12 袋。"
    },
    "sources": [
      {
        "id": "zyn-menthol-ice-slim-16-5mg-sweden-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-menthol-ice-slim-16-5mg-sweden-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-peach-mini-dry-3mg-thai-label",
    "slug": "zyn-peach-mini-dry-3mg-thai-label",
    "productName": "ZYN Peach Mini Dry 3 mg (Thai Label)",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "thailand"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Peach",
      "category": "fruit"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry"
    },
    "localizedShortDescription": {
      "en": "3 mg nicotine per mini dry pouch.",
      "zh": "每袋含尼古丁 3 毫克（Mini Dry 规格）。"
    },
    "sources": [
      {
        "id": "zyn-peach-mini-dry-3mg-thai-label-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-peach-mini-dry-3mg-thai-label/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  },
  {
    "id": "zyn-spearmint-mini-dry-3mg",
    "slug": "zyn-spearmint-mini-dry-3mg",
    "productName": "ZYN Spearmint Mini Dry 3 mg (Thai Label) (Sweden Label)",
    "brandId": "zyn",
    "series": "Mini Dry",
    "categoryId": "nicotine-pouches",
    "formatId": "pouch",
    "subcategory": "Tobacco-leaf-free nicotine pouch",
    "markets": [
      "sweden"
    ],
    "status": "active",
    "recordKind": "current",
    "containsTobacco": false,
    "tobaccoFree": true,
    "flavor": {
      "name": "Spearmint",
      "category": "mint"
    },
    "nicotine": {
      "nicotineStrengthMg": 3,
      "nicotinePerUnit": 3,
      "nicotineStrength": "3 mg per pouch"
    },
    "deliveryRoute": [
      "gingival",
      "buccal"
    ],
    "productTechnology": [
      "pouch-matrix"
    ],
    "specifications": {
      "kind": "pouch",
      "pouchSize": "Mini Dry"
    },
    "localizedShortDescription": {
      "en": "3 mg nicotine per mini dry pouch.",
      "zh": "每袋含尼古丁 3 毫克（Mini Dry 规格）。"
    },
    "sources": [
      {
        "id": "zyn-spearmint-mini-dry-3mg-engu",
        "sourceName": "Engu Pouches product listing",
        "sourceUrl": "https://engupouches.com/snus/zyn-spearmint-mini-dry-3mg/",
        "sourceType": "retail-reference",
        "accessedAt": "2026-11-30",
        "verifiedAt": "2026-11-30"
      }
    ],
    "verificationStatus": "pending",
    "lastVerified": "2026-11-30"
  }
];
