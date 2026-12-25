import type { Brand, Manufacturer, Product, ProductMarketListing, Source } from "@/types/catalog";

const syncDate = "2026-12-22";

const src = (
  id: string,
  sourceName: string,
  sourceUrl: string,
  sourceType: Source["sourceType"],
  notes?: string,
): Source => ({
  id,
  sourceName,
  sourceUrl,
  sourceType,
  accessedAt: syncDate,
  verifiedAt: syncDate,
  notes,
});

const pendingListing = (marketId: string, officialSource: Source): ProductMarketListing => ({
  marketId,
  status: "pending",
  officialProductSource: officialSource,
  notes: {
    en: "Storefront or official product page confirms SKU presentation; national marketing authorization in this market is not independently established.",
    zh: "官网或授权零售商品页确认该规格存在；但尚待独立核实该市场监管上市许可状态。",
  },
});

export const ngpManufacturers: Manufacturer[] = [
  {
    id: "flavour-warehouse-uk",
    slug: "flavour-warehouse-uk",
    name: "Flavour Warehouse Limited",
    country: "United Kingdom",
    officialWebsite: "https://www.perlz.co.uk/",
    sources: [
      src(
        "perlz-terms",
        "Perlz official Terms & Conditions (Flavour Warehouse Limited, Reg. 08791964, Darwen, UK)",
        "https://www.perlz.co.uk/",
        "official-brand",
      ),
    ],
  },
  {
    id: "nic-nac-naturals",
    slug: "nic-nac-naturals",
    name: "Nic Nac Naturals, LLC",
    country: "United States",
    officialWebsite: "https://www.nicnac.com/",
    sources: [
      src(
        "nicnac-terms",
        "Nic Nac Naturals official Terms & tin label (Manufactured in Spokane, WA, USA)",
        "https://www.nicnac.com/pages/terms-policies",
        "manufacturer",
      ),
    ],
  },
  {
    id: "rogue-holdings-llc",
    slug: "rogue-holdings-llc",
    name: "Rogue Holdings, LLC (Swisher International, Inc.)",
    country: "United States",
    officialWebsite: "https://www.roguenicotine.com/",
    sources: [
      src(
        "rogue-terms",
        "Rogue official Terms and Conditions (Jacksonville, FL, USA)",
        "https://www.roguenicotine.com/terms-and-conditions",
        "official-brand",
      ),
    ],
  },
  {
    id: "badael-company",
    slug: "badael-company",
    name: "Badael Company",
    country: "Saudi Arabia",
    officialWebsite: "https://badaelcompany.com/en",
    sources: [
      src(
        "badael-terms",
        "Badael Company Terms of Use & DZRT contact disclosure (Riyadh, Kingdom of Saudi Arabia)",
        "https://badaelcompany.com/en/terms-of-use",
        "manufacturer",
      ),
    ],
  },
  {
    id: "emplicure-consumer-ab",
    slug: "emplicure-consumer-ab",
    name: "Emplicure Consumer AB",
    country: "Sweden",
    officialWebsite: "https://klarpouch.com/en-int",
    sources: [
      src(
        "emplicure-klar",
        "KLAR official site (Emplicure Consumer AB, Reg. 559282-6431, Uppsala, Sweden)",
        "https://klarpouch.com/en-int",
        "manufacturer",
      ),
    ],
  },
  {
    id: "noat-sweden-ab",
    slug: "noat-sweden-ab",
    name: "NOAT Sweden AB",
    country: "Sweden",
    officialWebsite: "https://shop.noat.com/en-row",
    sources: [
      src(
        "noat-corporate",
        "NOAT official corporate disclosure (Reg. 5594274838, Hjärnarp, Skåne, Sweden)",
        "https://shop.noat.com/en-row",
        "manufacturer",
      ),
    ],
  },
  {
    id: "rv-karma-uk",
    slug: "rv-karma-uk",
    name: "RV Karma Limited",
    country: "United Kingdom",
    officialWebsite: "https://ubbspouches.com/",
    sources: [
      src(
        "ubbs-terms",
        "Übbs official Terms of Service (RV Karma Limited, Reg. 13811906, Sevenoaks, UK)",
        "https://ubbspouches.com/policies/terms-of-service",
        "official-brand",
      ),
    ],
  },
  {
    id: "apres-group-ab",
    slug: "apres-group-ab",
    name: "Après Nicotine AB (Après Group AB)",
    country: "Sweden",
    officialWebsite: "https://apres.se/",
    sources: [
      src(
        "apres-group-terms",
        "Après official Terms of Service (Après Nicotine AB / Après Group AB, Reg. 559280-9403, Stockholm, Sweden)",
        "https://apres.se/policies/terms-of-service",
        "manufacturer",
      ),
    ],
  },
];

export const ngpBrands: Brand[] = [
  {
    id: "perlz",
    slug: "perlz",
    name: "Perlz",
    parentCompany: "Flavour Warehouse Limited (retail operator) / Gallaher Limited (JTI UK co-promotion)",
    manufacturerIds: ["flavour-warehouse-uk"],
    brandCountry: "United Kingdom",
    countryOfOrigin: "United Kingdom",
    officialWebsite: "https://www.perlz.co.uk/",
    brandCountryBasis: {
      en: "Perlz UK storefront terms identify Flavour Warehouse Limited (Reg. 08791964, Darwen, Lancashire, UK); Nordic Spirit UK terms also reflect JTI UK (Gallaher Limited) UK promotional partnership.",
      zh: "Perlz 英国官网条款列明运营方 Flavour Warehouse Limited（英国兰开夏郡达温，注册号 08791964）；Nordic Spirit 英国官网条款亦载明其与 JTI UK（Gallaher Limited）的英国推广合作。",
    },
    localizedDescription: {
      en: "7 mm multilayered, sugar-free, tobacco-free dissolvable oral nicotine pearls (10-Perlz sachets & 30-Perlz dispensers).",
      zh: "7 毫米多层结构无糖无烟草口溶尼古丁珠粒（提供 10 粒装便携袋与 30 粒装按压分配盒）。",
    },
    sources: [
      src("perlz-home", "Perlz official UK store", "https://www.perlz.co.uk/", "official-brand"),
      src("perlz-nordic-terms", "Nordic Spirit UK Terms referencing Perlz promotions", "https://www.nordicspirit.co.uk/terms-and-conditions", "official-brand"),
    ],
    verificationStatus: "verified",
    lastVerified: syncDate,
  },
  {
    id: "nic-nac",
    slug: "nic-nac",
    name: "Nic Nac Naturals",
    parentCompany: "Nic Nac Naturals, LLC",
    manufacturerIds: ["nic-nac-naturals"],
    brandCountry: "United States",
    countryOfOrigin: "United States",
    officialWebsite: "https://www.nicnac.com/",
    brandCountryBasis: {
      en: "Nic Nac Naturals, LLC governs sales under United States law and labels tins as manufactured in Spokane, Washington, USA.",
      zh: "官网条款与罐身标签载明品牌主体 Nic Nac Naturals, LLC，生产地为美国华盛顿州斯波坎（Spokane, WA）。",
    },
    localizedDescription: {
      en: "Dissolvable non-tobacco synthetic free-base nicotine lozenges (Lip Bricks) formulated with xylitol, gum arabic, and food-grade essential oils (15 per tin).",
      zh: "美产可全溶解非烟草合成游离态尼古丁含片（15 片/盒），以木糖醇、阿拉伯胶及食品级精油制粒。",
    },
    sources: [
      src("nicnac-home", "Nic Nac Naturals official storefront", "https://www.nicnac.com/", "official-brand"),
      src("nicnac-terms-src", "Nic Nac Naturals terms & policies", "https://www.nicnac.com/pages/terms-policies", "official-brand"),
    ],
    verificationStatus: "verified",
    lastVerified: syncDate,
  },
  {
    id: "dzrt",
    slug: "dzrt",
    name: "DZRT",
    parentCompany: "Badael Company (Public Investment Fund)",
    manufacturerIds: ["badael-company"],
    brandCountry: "Saudi Arabia",
    countryOfOrigin: "Saudi Arabia",
    officialWebsite: "https://www.dzrt.com/en/home",
    brandCountryBasis: {
      en: "Founded by Saudi Arabia's Public Investment Fund (PIF), Badael Company (CR 1010798025, Riyadh, Saudi Arabia) manufactures and operates DZRT.",
      zh: "由沙特公共投资基金（PIF）设立的 Badael Company（总部位于沙特阿拉伯利雅得，商业登记号 1010798025）拥有并本土制造。",
    },
    localizedDescription: {
      en: "Saudi Arabian pharmaceutical-grade tobacco-free slim nicotine pouch brand developed by Badael Company.",
      zh: "沙特阿拉伯 Badael Company 研发与生产的医药级无烟草细长尼古丁袋品牌。",
    },
    sources: [
      src("dzrt-official", "DZRT official website", "https://www.dzrt.com/en/home", "official-brand"),
      src("badael-official", "Badael Company official site", "https://badaelcompany.com/en", "manufacturer"),
    ],
    verificationStatus: "verified",
    lastVerified: syncDate,
  },
  {
    id: "klar",
    slug: "klar",
    name: "KLAR",
    parentCompany: "Emplicure Consumer AB",
    manufacturerIds: ["emplicure-consumer-ab"],
    brandCountry: "Sweden",
    countryOfOrigin: "Sweden",
    officialWebsite: "https://klarpouch.com/en-int",
    brandCountryBasis: {
      en: "Emplicure Consumer AB (Reg. 559282-6431, Uppsala, Sweden) develops and markets KLAR bioceramic SERATEK® nicotine pouches.",
      zh: "瑞典乌普萨拉生物医药材料公司 Emplicure Consumer AB（注册号 559282-6431）自主研发与运营。",
    },
    localizedDescription: {
      en: "Swedish mini nicotine pouches built on patented SERATEK® calcium-based bioceramic matrix for controlled nicotine release.",
      zh: "来自瑞典乌普萨拉的迷你尼古丁袋品牌，搭载专利 SERATEK® 钙基生物陶瓷载体技术以优化释放曲线。",
    },
    sources: [src("klar-official", "KLAR official website", "https://klarpouch.com/en-int", "official-brand")],
    verificationStatus: "verified",
    lastVerified: syncDate,
  },
  {
    id: "noat",
    slug: "noat",
    name: "NOAT",
    parentCompany: "NOAT Sweden AB",
    manufacturerIds: ["noat-sweden-ab"],
    brandCountry: "Sweden",
    countryOfOrigin: "Sweden",
    officialWebsite: "https://shop.noat.com/en-row",
    brandCountryBasis: {
      en: "NOAT Sweden AB (Reg. 5594274838, Hjärnarp, Skåne, Sweden) produces and distributes NOAT pouches in Sweden.",
      zh: "瑞典企业 NOAT Sweden AB（注册号 5594274838，斯科讷省 Hjärnarp）于瑞典设计、生产与包装。",
    },
    localizedDescription: {
      en: "Microplastic-free, pH-neutral slim nicotine pouches crafted in Skåne, Sweden around a gluten-free oat-fiber matrix.",
      zh: "产自瑞典斯科讷的无微塑料、pH 中性细长尼古丁袋品牌，采用无麸质燕麦植物纤维基质。",
    },
    sources: [src("noat-official", "NOAT official store", "https://shop.noat.com/en-row", "official-brand")],
    verificationStatus: "verified",
    lastVerified: syncDate,
  },
  {
    id: "ubbs",
    slug: "ubbs",
    name: "Übbs",
    parentCompany: "RV Karma Limited",
    manufacturerIds: ["rv-karma-uk"],
    brandCountry: "United Kingdom",
    officialWebsite: "https://ubbspouches.com/",
    brandCountryBasis: {
      en: "Official Terms of Service identify British brand operator RV Karma Limited (Co. No. 13811906, Sevenoaks, Kent, UK).",
      zh: "官网服务条款披露英国注册公司 RV Karma Limited（公司号 13811906，肯特郡 Sevenoaks）为品牌运营方。",
    },
    localizedDescription: {
      en: "UK-operated slim tobacco-free nicotine pouch brand spanning 4 mg Mild through 20 mg Intense tiers.",
      zh: "英国运营的细长无烟草尼古丁袋品牌，覆盖 4 毫克轻柔至 20 毫克高强规格。",
    },
    sources: [src("ubbs-official", "Übbs official storefront & terms", "https://ubbspouches.com/", "official-brand")],
    verificationStatus: "verified",
    lastVerified: syncDate,
  },
  {
    id: "kuma",
    slug: "kuma",
    name: "KUMA",
    parentCompany: "Après Nicotine AB",
    manufacturerIds: ["apres-group-ab"],
    brandCountry: "Sweden",
    officialWebsite: "https://www.haypp.com/uk/nicotine-pouches/kuma",
    brandCountryBasis: {
      en: "Haypp UK product disclosures identify manufacturer Après Nicotine AB, verified under Swedish registration 559280-9403 in Stockholm.",
      zh: "经 Haypp UK 披露由瑞典企业 Après Nicotine AB（斯德哥尔摩注册号 559280-9403）生产运营。",
    },
    localizedDescription: {
      en: "Slim Swedish nicotine pouch range produced by Après Nicotine AB across 5.5 mg and 11 mg tiers.",
      zh: "瑞典 Après Nicotine AB 生产的细长型尼古丁袋系列，提供 5.5 毫克与 11 毫克档位。",
    },
    sources: [
      src("kuma-haypp", "Haypp UK KUMA brand catalog", "https://www.haypp.com/uk/nicotine-pouches/kuma", "retail-reference"),
      src("kuma-apres-terms", "Après Group AB Swedish registration", "https://apres.se/policies/terms-of-service", "manufacturer"),
    ],
    verificationStatus: "pending",
    lastVerified: syncDate,
  },
  {
    id: "fumi",
    slug: "fumi",
    name: "FUMi",
    officialWebsite: "https://www.haypp.com/uk/nicotine-pouches/fumi",
    brandCountryBasis: {
      en: "Haypp UK lists producer Helix AB; first-party brand corporate registry verification remains pending.",
      zh: "Haypp UK 商品信息标明制造商为 Helix AB；品牌独立工商注册地待一手核实。",
    },
    localizedDescription: {
      en: "Tobacco-free slim nicotine pouches featuring sweet, sour, salty-liquorice, and cooling flavor profiles.",
      zh: "主打咸甘草、酸甜果味及冰爽薄荷调配的细长型无烟草尼古丁袋品牌。",
    },
    sources: [src("fumi-haypp", "Haypp UK FUMi catalog", "https://www.haypp.com/uk/nicotine-pouches/fumi", "retail-reference")],
    verificationStatus: "pending",
    lastVerified: syncDate,
  },
  {
    id: "rush",
    slug: "rush",
    name: "RUSH",
    officialWebsite: "https://www.haypp.com/uk/nicotine-pouches/rush",
    brandCountryBasis: {
      en: "Haypp UK lists producer Dhalokia Tobacco; first-party brand corporate registration remains pending.",
      zh: "Haypp UK 商品页列明制造商为 Dhalokia Tobacco，尚待官网一手法人注册证明。",
    },
    localizedDescription: {
      en: "Slim high-flavor tobacco-free nicotine pouches ranging from 6 mg to 17 mg per pouch.",
      zh: "覆盖 6 至 17 毫克/袋的高风味浓度细长无烟草尼古丁袋品牌。",
    },
    sources: [src("rush-haypp", "Haypp UK RUSH catalog", "https://www.haypp.com/uk/nicotine-pouches/rush", "retail-reference")],
    verificationStatus: "pending",
    lastVerified: syncDate,
  },
  {
    id: "slay",
    slug: "slay",
    name: "SLAY.",
    officialWebsite: "https://www.haypp.com/uk/nicotine-pouches/slay",
    brandCountryBasis: {
      en: "Haypp UK lists producer House of Pouches; brand corporate headquarters awaits direct registry review.",
      zh: "Haypp UK 列明制造商为 House of Pouches，品牌归属国待进一步查验一级工商披露。",
    },
    localizedDescription: {
      en: "Micro-dose to normal mini all-white pouches (1 mg, 6 mg, 9 mg per pouch, 20 per can).",
      zh: "主打微剂量至常规浓度的迷你全白尼古丁袋品牌（1、6、9 毫克/袋，每罐 20 袋）。",
    },
    sources: [src("slay-haypp", "Haypp UK SLAY catalog", "https://www.haypp.com/uk/nicotine-pouches/slay", "retail-reference")],
    verificationStatus: "pending",
    lastVerified: syncDate,
  },
  {
    id: "neafs",
    slug: "neafs",
    name: "NEAFS",
    officialWebsite: "https://www.haypp.com/uk/nicotine-pouches/neafs",
    brandCountryBasis: {
      en: "Retail disclosures list brand NEAFS without a verified corporate headquarters filing in this session.",
      zh: "零售页面暂未独立披露经核验的总部工商注册文件，品牌归属待确认。",
    },
    localizedDescription: {
      en: "25-pouch slim nicotine pouch line spanning 7.8 mg Regular, 12 mg Strong, and 16.2 mg XStrong tiers.",
      zh: "每罐 25 袋装细长型尼古丁袋品牌，提供 7.8、12 与 16.2 毫克三档浓度。",
    },
    sources: [src("neafs-haypp", "Haypp UK NEAFS catalog", "https://www.haypp.com/uk/nicotine-pouches/neafs", "retail-reference")],
    verificationStatus: "pending",
    lastVerified: syncDate,
  },
  {
    id: "zeus",
    slug: "zeus",
    name: "ZEUS",
    officialWebsite: "https://www.whitepouches.com/us/snus",
    brandCountryBasis: {
      en: "WhitePouches product tables list manufacturer Nicotech OÜ; primary corporate entity registration awaits direct review.",
      zh: "WhitePouches 参数表列明制造商为 Nicotech OÜ，尚待直接企业官网注册证明核验。",
    },
    localizedDescription: {
      en: "Slim all-white nicotine pouches (20 pouches / 10 g per can) ranging from 4 mg Light to 25 mg Extreme Strong (50 mg/g).",
      zh: "细长型高跨度尼古丁袋品牌（每罐 20 袋 / 10 克），覆盖 4 毫克至 25 毫克（50 毫克/克）。",
    },
    sources: [src("zeus-wp", "WhitePouches ZEUS catalog", "https://www.whitepouches.com/us/snus", "retail-reference")],
    verificationStatus: "pending",
    lastVerified: syncDate,
  },
  {
    id: "stockholm-white",
    slug: "stockholm-white",
    name: "Stockholm White",
    officialWebsite: "https://www.whitepouches.com/us/snus",
    brandCountryBasis: {
      en: "WhitePouches lists Vivasnus and Twinroll Service AB across individual SKUs with Estonian manufacture noted on select tins; primary brand owner awaits confirmation.",
      zh: "不同规格标注 Vivasnus 与 Twinroll Service AB 等主体的产品信息，品牌直属国籍待进一步核实。",
    },
    localizedDescription: {
      en: "Slim tobacco-free nicotine pouches sold in 20-pouch cans spanning 4 mg Light through 12 mg X-Strong.",
      zh: "每罐 20 袋细长型无烟草尼古丁袋，浓度覆盖 4 毫克轻柔至 12 毫克特强。",
    },
    sources: [src("sw-wp", "WhitePouches Stockholm White listings", "https://www.whitepouches.com/us/snus", "retail-reference")],
    verificationStatus: "pending",
    lastVerified: syncDate,
  },
  {
    id: "royal-white",
    slug: "royal-white",
    name: "Royal White",
    officialWebsite: "https://www.whitepouches.com/us/royalwhite",
    brandCountryBasis: {
      en: "WhitePouches product tables list manufacturer Nicobros OU; direct corporate registration awaits verification.",
      zh: "WhitePouches 标注制造商为 Nicobros OU，品牌直属国待进一步一级核实。",
    },
    localizedDescription: {
      en: "22-pouch (11 g) slim nicotine pouch range rated at 8.3 mg/pouch (16.5 mg/g).",
      zh: "每罐 22 袋（11 克）细长无烟草尼古丁袋系列，单袋 8.3 毫克（16.5 毫克/克）。",
    },
    sources: [src("rw-wp", "WhitePouches Royal White catalog", "https://www.whitepouches.com/us/royalwhite", "retail-reference")],
    verificationStatus: "pending",
    lastVerified: syncDate,
  },
  {
    id: "buff-1up",
    slug: "buff-1up",
    name: "Buff 1Up",
    officialWebsite: "https://www.whitepouches.com/us/buff1up",
    brandCountryBasis: {
      en: "WhitePouches lists Twinroll Service as distributor and Estonian manufacture; brand owner registration remains unconfirmed.",
      zh: "零售页面标明 Twinroll Service 经销与爱沙尼亚制造，品牌归属国待确认。",
    },
    localizedDescription: {
      en: "Slim all-white nicotine pouch line in 20-pouch (10 g) cans.",
      zh: "每罐 20 袋（10 克）细长型全白尼古丁袋系列。",
    },
    sources: [src("b1-wp", "WhitePouches Buff 1Up listing", "https://www.whitepouches.com/us/buff1up", "retail-reference")],
    verificationStatus: "pending",
    lastVerified: syncDate,
  },
];

// --- Concise parameterized builders ---

type PouchTuple = {
  id: string;
  brandId: string;
  name: string;
  flavor: string;
  flavorCategory: string;
  mgUnit: number;
  mgGram: number;
  count: number;
  size: "Slim" | "Mini";
  netG?: number;
  strengthLabel?: string;
  brandScale?: string;
  manufacturerId?: string;
  origin?: string;
  markets: string[];
  url: string;
  sourceName: string;
  sourceType: Source["sourceType"];
  techNoteEn?: string;
  techNoteZh?: string;
};

const buildPouch = (t: PouchTuple): Product => {
  const s = src(`${t.id}-src`, t.sourceName, t.url, t.sourceType);
  return {
    id: t.id,
    slug: t.id,
    productName: t.name,
    brandId: t.brandId,
    categoryId: "nicotine-pouches",
    formatId: "pouch",
    manufacturerId: t.manufacturerId,
    countryOfOrigin: t.origin,
    markets: t.markets,
    marketListings: t.markets.map((m) => pendingListing(m, s)),
    status: "active",
    recordKind: "current",
    containsTobacco: false,
    tobaccoFree: true,
    deliveryRoute: ["buccal", "gingival"],
    productTechnology: [t.techNoteEn ? "other" : "pouch-matrix"],
    physicalFormDetails: {
      shape: "rectangular-pouch",
      unitization: "pre-portioned",
      useMode: "placement",
      commercialPresentation: t.name,
    },
    flavor: { name: t.flavor, category: t.flavorCategory },
    nicotine: {
      nicotineStrength: `${t.mgUnit} mg per pouch`,
      nicotineStrengthMg: t.mgUnit,
      nicotinePerUnit: t.mgUnit,
      nicotinePerGram: t.mgGram,
      strengthLabel: t.strengthLabel ?? `${t.mgUnit} mg per pouch`,
      brandScale: t.brandScale,
      nicotineSource: "unknown",
    },
    specifications: {
      kind: "pouch",
      pouchSize: t.size,
      portionsPerCan: t.count,
      ...(t.netG !== undefined ? { netWeightG: t.netG } : {}),
    },
    localizedShortDescription: {
      en: `${t.flavor} · ${t.mgUnit} mg/pouch (${t.mgGram} mg/g) · ${t.size} · ${t.count} per can${t.techNoteEn ? ` · ${t.techNoteEn}` : ""}`,
      zh: `${t.flavor} · 每袋 ${t.mgUnit} 毫克（${t.mgGram} 毫克/克）· ${t.size} · ${t.count} 袋装${t.techNoteZh ? ` · ${t.techNoteZh}` : ""}`,
    },
    researchNotes: t.techNoteEn
      ? {
          en: `${t.techNoteEn}. Cross-brand dot or bar scales are recorded strictly per brand disclosure and cannot be equated across manufacturers.`,
          zh: `${t.techNoteZh}。品牌内部圆点或进度条刻度仅按原厂页面如实记录，跨品牌之间不可直接换算。`,
        }
      : undefined,
    sources: [s],
    verificationStatus: t.sourceType === "official-brand" ? "verified" : "pending",
    lastVerified: syncDate,
  };
};

// 1. Perlz (7 UK oral pearl SKUs)
const perlzItems: [string, string, "Mint" | "Berry", "Moderate" | "Strong", 10 | 30, string, string][] = [
  ["perlz-berry-moderate-dispenser", "Perlz Berry Moderate (30 Dispenser)", "Berry", "Moderate", 30, "https://perlz.co.uk/products/perlz-berry-oral-nicotine-moderate-dispenser", ""],
  ["perlz-berry-strong-dispenser", "Perlz Berry Strong (30 Dispenser)", "Berry", "Strong", 30, "https://perlz.co.uk/products/perlz-berry-oral-nicotine-strong-dispenser", ""],
  ["perlz-berry-strong-sachet", "Perlz Berry Strong (10 Sachet)", "Berry", "Strong", 10, "https://perlz.co.uk/products/perlz-berry-oral-nicotine-strong", ""],
  ["perlz-mint-moderate-dispenser", "Perlz Mint Moderate (30 Dispenser)", "Mint", "Moderate", 30, "https://perlz.co.uk/products/perlz-mint-oral-nicotine-moderate-dispenser", "1 / 3 dots"],
  ["perlz-mint-strong-dispenser", "Perlz Mint Strong (30 Dispenser)", "Mint", "Strong", 30, "https://perlz.co.uk/products/mint-strong-dispenser-30-perlz", "2 / 3 dots"],
  ["perlz-mint-moderate-sachet", "Perlz Mint Moderate (10 Sachet)", "Mint", "Moderate", 10, "https://perlz.co.uk/products/perlz-mint-oral-nicotine-moderate", ""],
  ["perlz-mint-strong-sachet", "Perlz Mint Strong (10 Sachet)", "Mint", "Strong", 10, "https://perlz.co.uk/products/perlz-mint-oral-nicotine-strong", ""],
];

const perlzProducts: Product[] = perlzItems.map(([id, name, flavor, tier, packQty, url, scale]) => {
  const s = src(`${id}-src`, `Perlz official UK store: ${name}`, url, "official-brand");
  const packEn = packQty === 30 ? "30 Perlz per dispenser" : "10 Perlz per sachet";
  const packZh = packQty === 30 ? "30 粒/分配盒" : "10 粒/便携袋";
  return {
    id,
    slug: id,
    productName: name,
    brandId: "perlz",
    categoryId: "nicotine-lozenges-solids",
    subcategory: "Dissolvable oral nicotine pearl",
    formatId: "bead-pellet",
    manufacturerId: "flavour-warehouse-uk",
    parentCompany: "Flavour Warehouse Limited (UK retail operator)",
    countryOfOrigin: "United Kingdom",
    markets: ["united-kingdom"],
    marketListings: [pendingListing("united-kingdom", s)],
    status: "active",
    recordKind: "current",
    containsTobacco: false,
    tobaccoFree: true,
    deliveryRoute: ["sublingual", "oral-dissolution"],
    productTechnology: ["other"],
    physicalFormDetails: {
      shape: "spherical",
      unitization: "pre-portioned",
      useMode: "dissolution",
      commercialPresentation: `${name} (${packEn})`,
    },
    flavor: { name: flavor, category: flavor === "Mint" ? "mint" : "fruit" },
    nicotine: {
      nicotineStrength: tier,
      strengthLabel: tier,
      brandScale: scale || undefined,
      nicotineSource: "unknown",
    },
    specifications: {
      kind: "particulate",
      particleSize: "7 mm diameter multilayered pearl | 中文：直径 7 毫米多层结构微珠",
      particleShape: "Spherical | 中文：球形",
      sweetener: ["Xylitol", "Maltitol"],
      releaseType: "10–12 min sublingual dissolution | 中文：舌下 10–12 分钟渐进溶解",
    },
    localizedShortDescription: {
      en: `${flavor} · ${tier} · 7 mm dissolvable pearl · ${packEn} (mg undisclosed in product text)`,
      zh: `${flavor} · ${tier} · 7 毫米口溶微珠 · ${packZh}（官网正文未公开具体毫克数值）`,
    },
    researchNotes: {
      en: `Ingredients disclosed: Xylitol, Maltitol, Coating Agent, Flavourings, Nicotine. Official copy discloses "${tier}" tier and "${packEn}" without stating exact mg per pearl; numeric dosage is intentionally omitted rather than inferred.`,
      zh: `官网披露成分含木糖醇、麦芽糖醇、包衣剂、食用香料及尼古丁；页面仅载明「${tier}」强度与「${packZh}」，未在文本说明单粒毫克数，依原则保持待核实而不做推断。`,
    },
    sources: [s],
    verificationStatus: "pending",
    lastVerified: syncDate,
  };
});

// 2. Nic Nac Naturals (18 US dissolvable lozenge SKUs)
const nicNacFlavors: [string, string, string][] = [
  ["peppermint", "Peppermint", "mint"],
  ["spearmint", "Spearmint", "mint"],
  ["classic", "Classic", "unflavored"],
  ["blood-orange", "Blood Orange", "citrus"],
  ["wintergreen", "Wintergreen", "mint"],
  ["cool", "Cool", "mint"],
  ["lemon", "Lemon", "citrus"],
  ["tangerine", "Tangerine", "citrus"],
  ["grapefruit", "Grapefruit", "citrus"],
];

const nicNacProducts: Product[] = nicNacFlavors.flatMap(([fslug, fname, fcat]) =>
  ([3, 6] as const).map((mg): Product => {
    const id = `nic-nac-${fslug}-${mg}mg`;
    const url = `https://www.nicnac.com/products/${fslug}?strength=${mg}mg`;
    const s = src(`${id}-src`, `Nic Nac Naturals: ${fname} ${mg}mg`, url, "official-brand");
    return {
      id,
      slug: id,
      productName: `Nic Nac Naturals ${fname} ${mg} mg`,
      brandId: "nic-nac",
      categoryId: "nicotine-lozenges-solids",
      subcategory: "Dissolvable non-tobacco lozenge",
      formatId: "lozenge",
      manufacturerId: "nic-nac-naturals",
      parentCompany: "Nic Nac Naturals, LLC",
      countryOfOrigin: "United States",
      markets: ["united-states"],
      marketListings: [pendingListing("united-states", s)],
      status: "active",
      recordKind: "current",
      containsTobacco: false,
      tobaccoFree: true,
      deliveryRoute: ["buccal", "oral-dissolution"],
      productTechnology: ["lozenge-matrix"],
      physicalFormDetails: {
        shape: "oval",
        unitization: "pre-portioned",
        useMode: "dissolution",
        commercialPresentation: `Nic Nac ${fname} ${mg}mg (15 lozenges)`,
      },
      flavor: { name: fname, category: fcat },
      nicotine: {
        nicotineStrength: `${mg} mg per lozenge`,
        nicotineStrengthMg: mg,
        nicotinePerUnit: mg,
        nicotineSource: "synthetic",
        nicotineForm: "Synthetic non-tobacco free-base nicotine (S-enantiomer) | 中文：合成无烟草游离态尼古丁（S-对映体）",
        strengthLabel: `${mg} mg per lozenge`,
      },
      specifications: {
        kind: "lozenge",
        piecesPerPack: 15,
        sweetener: ["Xylitol"],
      },
      localizedShortDescription: {
        en: `${fname} · ${mg} mg per lozenge · 15 lozenges/tin · Synthetic S-enantiomer nicotine`,
        zh: `${fname} · 每含片 ${mg} 毫克 · 15 片/盒 · 合成 S-对映体尼古丁`,
      },
      researchNotes: {
        en: "Formulated with Xylitol, Gum Arabic, synthetic free-base S-enantiomer nicotine, food-grade essential oil, magnesium stearate, and stearic acid; manufactured in Spokane, WA.",
        zh: "配方公开为木糖醇、阿拉伯胶、合成游离态 S-对映体尼古丁、食品级精油、硬脂酸镁与硬脂酸；产于美国华盛顿州斯波坎。",
      },
      sources: [s],
      verificationStatus: "verified",
      lastVerified: syncDate,
    };
  }),
);

// 3. ZYN Melts UK (4 dissolvable tablet SKUs)
const zynMeltsList: [string, string, string, number, string, string][] = [
  ["zyn-melts-cool-mint-1mg", "ZYN Melts Cool Mint 1 mg", "Cool Mint", 1, "1 / 3 dots", "https://www.zyn.com/gb/en/shop/zyn-melts-cool-mint-1mg-can.html"],
  ["zyn-melts-cool-mint-2mg", "ZYN Melts Cool Mint 2 mg", "Cool Mint", 2, "2 / 3 dots", "https://www.zyn.com/gb/en/shop/zyn-melts-cool-mint-2mg-can.html"],
  ["zyn-melts-peppermint-1mg", "ZYN Melts Peppermint 1 mg", "Peppermint", 1, "1 / 3 dots", "https://www.zyn.com/gb/en/shop/zyn-melts-peppermint-1mg-can.html"],
  ["zyn-melts-peppermint-2mg", "ZYN Melts Peppermint 2 mg", "Peppermint", 2, "2 / 3 dots", "https://www.zyn.com/gb/en/shop/zyn-melts-peppermint-2mg-can.html"],
];

const zynMeltsProducts: Product[] = zynMeltsList.map(([id, name, flavor, mg, scale, url]) => {
  const s = src(`${id}-src`, `ZYN UK official shop: ${name}`, url, "official-brand");
  const hasPhoto = id !== "zyn-melts-cool-mint-2mg";
  return {
    id,
    slug: id,
    productName: name,
    brandId: "zyn",
    series: "Melts",
    categoryId: "nicotine-lozenges-solids",
    subcategory: "Dissolvable tablet",
    formatId: "tablet",
    manufacturerId: "swedish-match-ab",
    parentCompany: "Philip Morris International (PMI)",
    markets: ["united-kingdom"],
    marketListings: [pendingListing("united-kingdom", s)],
    status: "active",
    recordKind: "current",
    containsTobacco: false,
    tobaccoFree: true,
    deliveryRoute: ["buccal", "oral-dissolution"],
    productTechnology: ["compressed-tablet"],
    physicalFormDetails: {
      unitization: "pre-portioned",
      useMode: "dissolution",
      commercialPresentation: `${name} (20 tablets per can)`,
    },
    flavor: { name: flavor, category: "mint" },
    nicotine: {
      nicotineStrength: `${mg} mg per tablet`,
      nicotineStrengthMg: mg,
      nicotinePerUnit: mg,
      brandScale: scale,
      nicotineSource: "unknown",
    },
    specifications: {
      kind: "tablet",
      piecesPerPack: 20,
    },
    localizedShortDescription: {
      en: `${flavor} · ${mg} mg per dissolvable tablet · 20 tablets/can (ZYN Melts UK)`,
      zh: `${flavor} · 每片 ${mg} 毫克口融片 · 20 片/盒（ZYN Melts 英国系列）`,
    },
    sources: [s],
    verificationStatus: hasPhoto ? "verified" : "pending",
    lastVerified: syncDate,
  };
});

// 4. Rogue Nicotine Gum (2 US SKUs)
const rogueGumProducts: Product[] = (
  [
    ["rogue-gum-wintergreen-4mg", "Rogue Nicotine Gum Wintergreen 4 mg", "Wintergreen", "https://www.roguenicotine.com/products/gum/nicotine-gum-5-pack-wintergreen"],
    ["rogue-gum-peppermint-4mg", "Rogue Nicotine Gum Peppermint 4 mg", "Peppermint", "https://www.roguenicotine.com/products/gum/nicotine-gum-5-pack-peppermint"],
  ] as const
).map(([id, name, flavor, url]) => {
  const s = src(`${id}-src`, `Rogue official Gum PDP: ${name}`, url, "official-brand");
  return {
    id,
    slug: id,
    productName: name,
    brandId: "rogue",
    series: "Nicotine Gum",
    categoryId: "nicotine-gum-confectionery",
    subcategory: "Nicotine gum",
    formatId: "gum",
    manufacturerId: "rogue-holdings-llc",
    parentCompany: "Swisher International, Inc.",
    markets: ["united-states"],
    marketListings: [pendingListing("united-states", s)],
    status: "active",
    recordKind: "current",
    containsTobacco: false,
    tobaccoFree: true,
    deliveryRoute: ["buccal", "chewing"],
    productTechnology: ["gum-base"],
    physicalFormDetails: {
      unitization: "pre-portioned",
      useMode: "chewing",
      commercialPresentation: `${name} (20 pieces per tin)`,
    },
    flavor: { name: flavor, category: "mint" },
    nicotine: {
      nicotineStrength: "4 mg per piece",
      nicotineStrengthMg: 4,
      nicotinePerUnit: 4,
      nicotineSource: "tobacco-derived",
      nicotineForm: "Nicotine polacrilex (tobacco-leaf extracted) | 中文：烟叶提取聚克立林尼古丁复合物",
      strengthLabel: "4 mg per piece",
    },
    specifications: {
      kind: "gum",
      piecesPerPack: 20,
      netWeightG: 36,
    },
    localizedShortDescription: {
      en: `${flavor} · 4 mg per piece · 20 pieces / 36 g per tin (Nicotine polacrilex)`,
      zh: `${flavor} · 每粒 4 毫克 · 20 粒 / 36 克盒装（聚克立林尼古丁）`,
    },
    sources: [s],
    verificationStatus: "verified",
    lastVerified: syncDate,
  };
});

// 5. Curated New Global Pouch Brands (Haypp UK + WhitePouches, 56 SKUs)
const pouchTuples: PouchTuple[] = [
  // DZRT (5 UK SKUs — Badael Company, Saudi Arabia)
  { id: "dzrt-mint-fusion-6mg", brandId: "dzrt", name: "DZRT Mint Fusion 6 mg", flavor: "Mint Fusion", flavorCategory: "mint", mgUnit: 6, mgGram: 12.8, count: 20, size: "Slim", manufacturerId: "badael-company", origin: "Saudi Arabia", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/dzrt/dzrt-mint-fusion-6mg", sourceName: "Haypp UK: DZRT Mint Fusion 6mg", sourceType: "retail-reference", brandScale: "Medium" },
  { id: "dzrt-twilight-burst-6mg", brandId: "dzrt", name: "DZRT Twilight Burst 6 mg", flavor: "Blackcurrant", flavorCategory: "fruit", mgUnit: 6, mgGram: 12.8, count: 20, size: "Slim", manufacturerId: "badael-company", origin: "Saudi Arabia", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/dzrt/dzrt-twilight-burst-6mg", sourceName: "Haypp UK: DZRT Twilight Burst 6mg", sourceType: "retail-reference", brandScale: "Medium" },
  { id: "dzrt-icy-rush-7mg", brandId: "dzrt", name: "DZRT Icy Rush 7 mg", flavor: "Icy Rush Mint", flavorCategory: "mint", mgUnit: 7, mgGram: 14.9, count: 20, size: "Slim", manufacturerId: "badael-company", origin: "Saudi Arabia", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/dzrt/dzrt-icy-rush-7mg", sourceName: "Haypp UK: DZRT Icy Rush 7mg", sourceType: "retail-reference", brandScale: "Medium" },
  { id: "dzrt-garden-mint-6mg", brandId: "dzrt", name: "DZRT Garden Mint 6 mg", flavor: "Garden Mint", flavorCategory: "mint", mgUnit: 6, mgGram: 12.8, count: 20, size: "Slim", manufacturerId: "badael-company", origin: "Saudi Arabia", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/dzrt/dzrt-garden-mint-6mg", sourceName: "Haypp UK: DZRT Garden Mint 6mg", sourceType: "retail-reference", brandScale: "2 / 3 dots (Medium)" },
  { id: "dzrt-highland-berries-6mg", brandId: "dzrt", name: "DZRT Highland Berries 6 mg", flavor: "Highland Berries", flavorCategory: "fruit", mgUnit: 6, mgGram: 12.8, count: 20, size: "Slim", manufacturerId: "badael-company", origin: "Saudi Arabia", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/dzrt/dzrt-highland-berries-6mg", sourceName: "Haypp UK: DZRT Highland Berries 6mg", sourceType: "retail-reference", brandScale: "Medium" },

  // KLAR (5 Mini SKUs — Emplicure Consumer AB, SERATEK bioceramic matrix)
  { id: "klar-mint-mini-3mg", brandId: "klar", name: "KLAR Mint Regular Mini 3.2 mg", flavor: "Mint", flavorCategory: "mint", mgUnit: 3.2, mgGram: 7.5, count: 20, size: "Mini", manufacturerId: "emplicure-consumer-ab", origin: "Sweden", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/klar/klar-mint-mini", sourceName: "Haypp UK: KLAR Mint Regular Mini", sourceType: "retail-reference", techNoteEn: "Patented SERATEK calcium-based bioceramic matrix", techNoteZh: "专利 SERATEK 钙基生物陶瓷载体技术" },
  { id: "klar-mint-mini-strong-6mg", brandId: "klar", name: "KLAR Mint Strong Mini 6.4 mg", flavor: "Mint", flavorCategory: "mint", mgUnit: 6.4, mgGram: 15, count: 20, size: "Mini", manufacturerId: "emplicure-consumer-ab", origin: "Sweden", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/klar/klar-mint-mini-strong", sourceName: "Haypp UK: KLAR Mint Strong Mini", sourceType: "retail-reference", techNoteEn: "Patented SERATEK calcium-based bioceramic matrix", techNoteZh: "专利 SERATEK 钙基生物陶瓷载体技术" },
  { id: "klar-blueberry-mint-mini-3mg", brandId: "klar", name: "KLAR Blueberry & Mint Regular Mini 3.2 mg", flavor: "Blueberry & Mint", flavorCategory: "fruit-mint", mgUnit: 3.2, mgGram: 7.5, count: 20, size: "Mini", manufacturerId: "emplicure-consumer-ab", origin: "Sweden", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/klar/klar-blueberry-mint-mini-regular", sourceName: "Haypp UK: KLAR Blueberry & Mint Mini", sourceType: "retail-reference", techNoteEn: "Patented SERATEK calcium-based bioceramic matrix", techNoteZh: "专利 SERATEK 钙基生物陶瓷载体技术" },
  { id: "klar-strawberry-basil-mini-6mg", brandId: "klar", name: "KLAR Strawberry & Basil Strong Mini 6.4 mg", flavor: "Strawberry & Basil", flavorCategory: "fruit", mgUnit: 6.4, mgGram: 15, count: 20, size: "Mini", manufacturerId: "emplicure-consumer-ab", origin: "Sweden", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/klar/klar-strawberry-basil-mini-strong", sourceName: "Haypp UK: KLAR Strawberry & Basil Mini", sourceType: "retail-reference", techNoteEn: "Patented SERATEK calcium-based bioceramic matrix", techNoteZh: "专利 SERATEK 钙基生物陶瓷载体技术" },
  { id: "klar-blank-mini-9mg", brandId: "klar", name: "KLAR BLANK Extra Strong Mini 9.4 mg", flavor: "Flavor Free", flavorCategory: "unflavored", mgUnit: 9.4, mgGram: 15, count: 20, size: "Mini", manufacturerId: "emplicure-consumer-ab", origin: "Sweden", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/klar/klar-blank-mini-extra-strong", sourceName: "Haypp UK: KLAR BLANK Extra Strong Mini", sourceType: "retail-reference", techNoteEn: "Patented SERATEK calcium-based bioceramic matrix", techNoteZh: "专利 SERATEK 钙基生物陶瓷载体技术" },

  // NOAT (7 Slim SKUs — NOAT Sweden AB, oat fiber)
  { id: "noat-cold-mint-10mg", brandId: "noat", name: "NOAT Cold Mint 10 mg", flavor: "Cold Mint", flavorCategory: "mint", mgUnit: 10, mgGram: 20, count: 20, size: "Slim", manufacturerId: "noat-sweden-ab", origin: "Sweden", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/noat/noat-coldmint-10mg", sourceName: "Haypp UK: NOAT Cold Mint 10mg", sourceType: "retail-reference", techNoteEn: "Gluten-free oat fiber matrix, pH-neutral & microplastic-free", techNoteZh: "无麸质燕麦纤维基质、pH 中性且不含微塑料" },
  { id: "noat-peppermint-7mg", brandId: "noat", name: "NOAT Peppermint 7 mg", flavor: "Peppermint", flavorCategory: "mint", mgUnit: 7, mgGram: 14, count: 20, size: "Slim", manufacturerId: "noat-sweden-ab", origin: "Sweden", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/noat/noat-peppermint-7mg", sourceName: "Haypp UK: NOAT Peppermint 7mg", sourceType: "retail-reference", techNoteEn: "Gluten-free oat fiber matrix, pH-neutral & microplastic-free", techNoteZh: "无麸质燕麦纤维基质、pH 中性且不含微塑料" },
  { id: "noat-spearmint-4mg", brandId: "noat", name: "NOAT Spearmint 4 mg", flavor: "Spearmint", flavorCategory: "mint", mgUnit: 4, mgGram: 8, count: 20, size: "Slim", manufacturerId: "noat-sweden-ab", origin: "Sweden", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/noat/noat-spearmint-4mg", sourceName: "Haypp UK: NOAT Spearmint 4mg", sourceType: "retail-reference", techNoteEn: "Gluten-free oat fiber matrix, pH-neutral & microplastic-free", techNoteZh: "无麸质燕麦纤维基质、pH 中性且不含微塑料" },
  { id: "noat-ginger-peach-7mg", brandId: "noat", name: "NOAT Ginger Peach 7 mg", flavor: "Ginger & Peach", flavorCategory: "fruit", mgUnit: 7, mgGram: 14, count: 20, size: "Slim", manufacturerId: "noat-sweden-ab", origin: "Sweden", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/noat/noat-ginger-peach-7mg", sourceName: "Haypp UK: NOAT Ginger Peach 7mg", sourceType: "retail-reference", techNoteEn: "Gluten-free oat fiber matrix, pH-neutral & microplastic-free", techNoteZh: "无麸质燕麦纤维基质、pH 中性且不含微塑料" },
  { id: "noat-spicy-melon-7mg", brandId: "noat", name: "NOAT Spicy Melon 7 mg", flavor: "Spices & Watermelon", flavorCategory: "fruit", mgUnit: 7, mgGram: 14, count: 20, size: "Slim", manufacturerId: "noat-sweden-ab", origin: "Sweden", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/noat/noat-spicy-melon-7mg", sourceName: "Haypp UK: NOAT Spicy Melon 7mg", sourceType: "retail-reference", techNoteEn: "Gluten-free oat fiber matrix, pH-neutral & microplastic-free", techNoteZh: "无麸质燕麦纤维基质、pH 中性且不含微塑料" },
  { id: "noat-matcha-7mg", brandId: "noat", name: "NOAT Matcha 7 mg", flavor: "Matcha", flavorCategory: "tea", mgUnit: 7, mgGram: 14, count: 20, size: "Slim", manufacturerId: "noat-sweden-ab", origin: "Sweden", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/noat/noat-matcha-7mg", sourceName: "Haypp UK: NOAT Matcha 7mg", sourceType: "retail-reference", techNoteEn: "Gluten-free oat fiber matrix, pH-neutral & microplastic-free", techNoteZh: "无麸质燕麦纤维基质、pH 中性且不含微塑料" },
  { id: "noat-spicy-lime-7mg", brandId: "noat", name: "NOAT Spicy Lime 7 mg", flavor: "Lime & Spices", flavorCategory: "citrus", mgUnit: 7, mgGram: 14, count: 20, size: "Slim", manufacturerId: "noat-sweden-ab", origin: "Sweden", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/noat/noat-spicy-lime-7mg", sourceName: "Haypp UK: NOAT Spicy Lime 7mg", sourceType: "retail-reference", techNoteEn: "Gluten-free oat fiber matrix, pH-neutral & microplastic-free", techNoteZh: "无麸质燕麦纤维基质、pH 中性且不含微塑料" },

  // FUMi (5 Slim SKUs)
  { id: "fumi-freezy-mint-11mg", brandId: "fumi", name: "FUMi Freezy Mint Extra Strong 11 mg", flavor: "Spearmint", flavorCategory: "mint", mgUnit: 11, mgGram: 15.7, count: 20, size: "Slim", brandScale: "5 / 6 squares", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/fumi/fumi-freezy-mint-extra-strong", sourceName: "Haypp UK: FUMi Freezy Mint 11mg", sourceType: "retail-reference" },
  { id: "fumi-strawberry-8mg", brandId: "fumi", name: "FUMi Strawberry 8 mg", flavor: "Strawberry", flavorCategory: "fruit", mgUnit: 8, mgGram: 11.4, count: 20, size: "Slim", brandScale: "4 / 6 squares", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/fumi/fumi-tangy-strawberry-strong", sourceName: "Haypp UK: FUMi Strawberry 8mg", sourceType: "retail-reference" },
  { id: "fumi-spearmint-11mg", brandId: "fumi", name: "FUMi Spearmint Extra Strong 11 mg", flavor: "Spearmint", flavorCategory: "mint", mgUnit: 11, mgGram: 11.4, count: 20, size: "Slim", brandScale: "5 / 6 squares", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/fumi/fumi-spearmint-extra-strong", sourceName: "Haypp UK: FUMi Spearmint 11mg", sourceType: "retail-reference" },
  { id: "fumi-fiery-mango-8mg", brandId: "fumi", name: "FUMi Fiery Mango Strong 8 mg", flavor: "Chilli & Mango", flavorCategory: "fruit", mgUnit: 8, mgGram: 11.4, count: 20, size: "Slim", brandScale: "4 / 6 squares", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/fumi/fumi-fiery-mango-strong", sourceName: "Haypp UK: FUMi Fiery Mango 8mg", sourceType: "retail-reference" },
  { id: "fumi-salty-raspberry-8mg", brandId: "fumi", name: "FUMi Salty Raspberry Strong 8 mg", flavor: "Liquorice & Raspberry", flavorCategory: "fruit", mgUnit: 8, mgGram: 11.4, count: 20, size: "Slim", brandScale: "4 / 6 squares", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/fumi/fumi-salty-raspberry-strong", sourceName: "Haypp UK: FUMi Salty Raspberry 8mg", sourceType: "retail-reference" },

  // Übbs (5 Slim SKUs — RV Karma Limited)
  { id: "ubbs-coffee-4mg", brandId: "ubbs", name: "Übbs Coffee 4 mg", flavor: "Coffee", flavorCategory: "coffee", mgUnit: 4, mgGram: 5.52, count: 20, size: "Slim", brandScale: "1 / 5 dots (Mild)", manufacturerId: "rv-karma-uk", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/ubbs-pouches/ubbs-coffee-4mg", sourceName: "Haypp UK: Übbs Coffee 4mg", sourceType: "retail-reference" },
  { id: "ubbs-salted-caramel-6mg", brandId: "ubbs", name: "Übbs Salted Caramel 6 mg", flavor: "Salted Caramel", flavorCategory: "specialty", mgUnit: 6, mgGram: 8.3, count: 20, size: "Slim", brandScale: "2 / 5 dots (Regular)", manufacturerId: "rv-karma-uk", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/ubbs-pouches/ubbs-salted-caramel", sourceName: "Haypp UK: Übbs Salted Caramel 6mg", sourceType: "retail-reference" },
  { id: "ubbs-ice-cold-11mg", brandId: "ubbs", name: "Übbs Ice Cold 11 mg", flavor: "Menthol", flavorCategory: "mint", mgUnit: 11, mgGram: 15.2, count: 20, size: "Slim", brandScale: "3 / 5 dots (Strong)", manufacturerId: "rv-karma-uk", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/ubbs-pouches/ubbs-ice-cold-11mg", sourceName: "Haypp UK: Übbs Ice Cold 11mg", sourceType: "retail-reference" },
  { id: "ubbs-berry-11mg", brandId: "ubbs", name: "Übbs Berry 11 mg", flavor: "Mixed Berries", flavorCategory: "fruit", mgUnit: 11, mgGram: 15.2, count: 20, size: "Slim", brandScale: "3 / 5 dots (Strong)", manufacturerId: "rv-karma-uk", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/ubbs-pouches/ubbs-berry-strong", sourceName: "Haypp UK: Übbs Berry 11mg", sourceType: "retail-reference" },
  { id: "ubbs-peppermint-20mg", brandId: "ubbs", name: "Übbs Peppermint 20 mg", flavor: "Peppermint", flavorCategory: "mint", mgUnit: 20, mgGram: 27.59, count: 20, size: "Slim", brandScale: "5 / 5 dots (Intense)", manufacturerId: "rv-karma-uk", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/ubbs-pouches/ubbs-peppermint-intense-ultra-strong", sourceName: "Haypp UK: Übbs Peppermint 20mg", sourceType: "retail-reference" },

  // RUSH (5 Slim SKUs)
  { id: "rush-labs-spicy-pineapple-6mg", brandId: "rush", name: "RUSH LABS Spicy Pineapple 6 mg", flavor: "Chilli & Pineapple", flavorCategory: "fruit", mgUnit: 6, mgGram: 8.57, count: 20, size: "Slim", brandScale: "2 / 6 dots", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/rush/rush-labs-spicy-pineapple-6mg", sourceName: "Haypp UK: RUSH LABS Spicy Pineapple 6mg", sourceType: "retail-reference" },
  { id: "rush-green-apple-11mg", brandId: "rush", name: "RUSH Green Apple 11 mg", flavor: "Green Apple", flavorCategory: "fruit", mgUnit: 11, mgGram: 16, count: 20, size: "Slim", brandScale: "3 / 5 dots", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/rush/rush-green-apple-11-2mg", sourceName: "Haypp UK: RUSH Green Apple 11mg", sourceType: "retail-reference" },
  { id: "rush-classic-cola-11mg", brandId: "rush", name: "RUSH Classic Cola 11 mg", flavor: "Cola & Lime", flavorCategory: "specialty", mgUnit: 11, mgGram: 16, count: 20, size: "Slim", brandScale: "3 / 5 dots", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/rush/rush-classic-cola-11-2mg", sourceName: "Haypp UK: RUSH Classic Cola 11mg", sourceType: "retail-reference" },
  { id: "rush-espressino-11mg", brandId: "rush", name: "RUSH Espressino 11 mg", flavor: "Caramel & Espresso", flavorCategory: "coffee", mgUnit: 11, mgGram: 16, count: 20, size: "Slim", brandScale: "3 / 5 dots", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/rush/rush-espressino-11-2mg", sourceName: "Haypp UK: RUSH Espressino 11mg", sourceType: "retail-reference" },
  { id: "rush-nordic-peppermint-17mg", brandId: "rush", name: "RUSH Nordic Peppermint 17 mg", flavor: "Peppermint", flavorCategory: "mint", mgUnit: 17, mgGram: 24.29, count: 20, size: "Slim", brandScale: "4 / 5 dots", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/rush/rush-nordic-peppermint-17mg", sourceName: "Haypp UK: RUSH Nordic Peppermint 17mg", sourceType: "retail-reference" },

  // SLAY. (4 Mini SKUs)
  { id: "slay-raspberry-sky-1mg", brandId: "slay", name: "SLAY. Raspberry Sky 1 mg", flavor: "Raspberry", flavorCategory: "fruit", mgUnit: 1, mgGram: 2.5, count: 20, size: "Mini", brandScale: "1 / 6 stars", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/slay/slay-raspberry-sky-1mg", sourceName: "Haypp UK: SLAY Raspberry Sky 1mg", sourceType: "retail-reference" },
  { id: "slay-raspberry-sky-6mg", brandId: "slay", name: "SLAY. Raspberry Sky 6 mg", flavor: "Raspberry", flavorCategory: "fruit", mgUnit: 6, mgGram: 15, count: 20, size: "Mini", brandScale: "3 / 6 stars", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/slay/slay-raspberry-sky-6mg", sourceName: "Haypp UK: SLAY Raspberry Sky 6mg", sourceType: "retail-reference" },
  { id: "slay-matcha-mint-6mg", brandId: "slay", name: "SLAY. Matcha Mint 6 mg", flavor: "Matcha Mint", flavorCategory: "tea", mgUnit: 6, mgGram: 15, count: 20, size: "Mini", brandScale: "3 / 6 stars", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/slay/slay-matcha-mint-6mg", sourceName: "Haypp UK: SLAY Matcha Mint 6mg", sourceType: "retail-reference" },
  { id: "slay-mad-menthol-9mg", brandId: "slay", name: "SLAY. Mad Menthol 9 mg", flavor: "Menthol", flavorCategory: "mint", mgUnit: 9, mgGram: 22.5, count: 20, size: "Mini", brandScale: "4 / 6 stars", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/slay/slay-mad-menthol-9mg", sourceName: "Haypp UK: SLAY Mad Menthol 9mg", sourceType: "retail-reference" },

  // KUMA (4 Slim SKUs — Après Nicotine AB, Sweden)
  { id: "kuma-ice-cool-5-5mg", brandId: "kuma", name: "KUMA Ice Cool 5.5 mg", flavor: "Mint", flavorCategory: "mint", mgUnit: 5.5, mgGram: 10, count: 20, size: "Slim", manufacturerId: "apres-group-ab", origin: "Sweden", brandScale: "3 / 6 dots", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/kuma/kuma-ice-cool-5-5mg", sourceName: "Haypp UK: KUMA Ice Cool 5.5mg", sourceType: "retail-reference" },
  { id: "kuma-wintergreen-5-5mg", brandId: "kuma", name: "KUMA Wintergreen 5.5 mg", flavor: "Wintergreen", flavorCategory: "mint", mgUnit: 5.5, mgGram: 10, count: 20, size: "Slim", manufacturerId: "apres-group-ab", origin: "Sweden", brandScale: "3 / 6 dots", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/kuma/kuma-wintergreen-5-5mg", sourceName: "Haypp UK: KUMA Wintergreen 5.5mg", sourceType: "retail-reference" },
  { id: "kuma-cherry-11mg", brandId: "kuma", name: "KUMA Cherry Ultra Strong 11 mg", flavor: "Cherry", flavorCategory: "fruit", mgUnit: 11, mgGram: 20, count: 20, size: "Slim", manufacturerId: "apres-group-ab", origin: "Sweden", brandScale: "6 / 6 dots", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/kuma/kuma-cherry", sourceName: "Haypp UK: KUMA Cherry 11mg", sourceType: "retail-reference" },
  { id: "kuma-banana-toffee-11mg", brandId: "kuma", name: "KUMA Banana Toffee Ultra Strong 11 mg", flavor: "Banana & Caramel", flavorCategory: "fruit", mgUnit: 11, mgGram: 20, count: 20, size: "Slim", manufacturerId: "apres-group-ab", origin: "Sweden", brandScale: "6 / 6 dots", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/kuma/kuma-banana-toffee", sourceName: "Haypp UK: KUMA Banana Toffee 11mg", sourceType: "retail-reference" },

  // NEAFS (4 Slim SKUs, 25 per can)
  { id: "neafs-lush-ice-7-8mg", brandId: "neafs", name: "NEAFS Lush Ice Regular 7.8 mg", flavor: "Mint & Watermelon", flavorCategory: "fruit-mint", mgUnit: 7.8, mgGram: 13, count: 25, size: "Slim", brandScale: "2 / 6 dots (Regular)", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/neafs/neafs-lush-ice-8mg", sourceName: "Haypp UK: NEAFS Lush Ice 7.8mg", sourceType: "retail-reference" },
  { id: "neafs-mint-fusion-12mg", brandId: "neafs", name: "NEAFS Mint Fusion Strong 12 mg", flavor: "Menthol & Mint", flavorCategory: "mint", mgUnit: 12, mgGram: 20, count: 25, size: "Slim", brandScale: "3 / 6 dots (Strong)", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/neafs/neafs-mint-fusion-12mg", sourceName: "Haypp UK: NEAFS Mint Fusion 12mg", sourceType: "retail-reference" },
  { id: "neafs-blueberry-ice-12mg", brandId: "neafs", name: "NEAFS Blueberry Ice Strong 12 mg", flavor: "Blueberry & Mint", flavorCategory: "fruit-mint", mgUnit: 12, mgGram: 20, count: 25, size: "Slim", brandScale: "3 / 6 dots (Strong)", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/neafs/neafs-blueberry-ice-12mg", sourceName: "Haypp UK: NEAFS Blueberry Ice 12mg", sourceType: "retail-reference" },
  { id: "neafs-ice-cool-16-2mg", brandId: "neafs", name: "NEAFS Ice Cool XStrong 16.2 mg", flavor: "Menthol", flavorCategory: "mint", mgUnit: 16.2, mgGram: 27, count: 25, size: "Slim", brandScale: "4 / 6 dots (XStrong)", markets: ["united-kingdom"], url: "https://www.haypp.com/uk/nicotine-pouches/neafs/neafs-ice-cool-16mg", sourceName: "Haypp UK: NEAFS Ice Cool 16.2mg", sourceType: "retail-reference" },

  // ZEUS (4 Slim SKUs, WhitePouches)
  { id: "zeus-arctic-freeze-4mg", brandId: "zeus", name: "ZEUS Arctic Freeze Light 4 mg", flavor: "Arctic Freeze Mint", flavorCategory: "mint", mgUnit: 4, mgGram: 8, count: 20, size: "Slim", netG: 10, brandScale: "Light (Sting 7/10)", markets: ["united-states"], url: "https://www.whitepouches.com/us/zeus-arctic-freeze-4mg", sourceName: "WhitePouches: ZEUS Arctic Freeze Light", sourceType: "retail-reference" },
  { id: "zeus-cherry-blossom-10mg", brandId: "zeus", name: "ZEUS Cherry Blossom Strong 10 mg", flavor: "Cherry", flavorCategory: "fruit", mgUnit: 10, mgGram: 20, count: 20, size: "Slim", netG: 10, brandScale: "4 / 5 bolts (Strong)", markets: ["united-states"], url: "https://www.whitepouches.com/us/zeus-cherry-blossom-strong", sourceName: "WhitePouches: ZEUS Cherry Blossom Strong", sourceType: "retail-reference" },
  { id: "zeus-tropic-burst-10mg", brandId: "zeus", name: "ZEUS Tropic Burst Strong 10 mg", flavor: "Mango", flavorCategory: "fruit", mgUnit: 10, mgGram: 20, count: 20, size: "Slim", netG: 10, brandScale: "4 / 5 bolts (Strong)", markets: ["united-states"], url: "https://www.whitepouches.com/us/zeus-tropic-burst-strong", sourceName: "WhitePouches: ZEUS Tropic Burst Strong", sourceType: "retail-reference" },
  { id: "zeus-mint-rage-25mg", brandId: "zeus", name: "ZEUS Mint Rage X-Strong 25 mg", flavor: "Mint", flavorCategory: "mint", mgUnit: 25, mgGram: 50, count: 20, size: "Slim", netG: 10, brandScale: "Extreme Strong (Sting 8/10)", markets: ["united-states"], url: "https://www.whitepouches.com/us/zeus-mint-rage-x-strong", sourceName: "WhitePouches: ZEUS Mint Rage X-Strong", sourceType: "retail-reference" },

  // Buff 1Up (1 Slim SKU, WhitePouches)
  { id: "buff-1up-lava-4mg", brandId: "buff-1up", name: "BUFF 1UP Lava Light 4 mg", flavor: "Fizzy Cola", flavorCategory: "specialty", mgUnit: 4, mgGram: 8, count: 20, size: "Slim", netG: 10, origin: "Estonia", brandScale: "2 / 5 dots (Light)", markets: ["united-states"], url: "https://www.whitepouches.com/us/buff-1up-lava-4mg-1_-can", sourceName: "WhitePouches: BUFF 1UP Lava Light", sourceType: "retail-reference" },

  // Stockholm White (4 Slim SKUs, WhitePouches)
  { id: "stockholm-white-wintergreen-4mg", brandId: "stockholm-white", name: "Stockholm White Wintergreen Light 4 mg", flavor: "Wintergreen", flavorCategory: "mint", mgUnit: 4, mgGram: 8, count: 20, size: "Slim", netG: 10, brandScale: "2 / 5 dots (Light)", markets: ["united-states"], url: "https://www.whitepouches.com/us/stockholm-white-wintergreen-light", sourceName: "WhitePouches: Stockholm White Wintergreen Light", sourceType: "retail-reference" },
  { id: "stockholm-white-arctic-menthol-8mg", brandId: "stockholm-white", name: "Stockholm White Arctic Menthol Strong 8 mg", flavor: "Arctic Menthol", flavorCategory: "mint", mgUnit: 8, mgGram: 16, count: 20, size: "Slim", netG: 10, brandScale: "4 / 5 dots", markets: ["united-states"], url: "https://www.whitepouches.com/us/stockholm-white-arctic-menthol-strong", sourceName: "WhitePouches: Stockholm White Arctic Menthol Strong", sourceType: "retail-reference" },
  { id: "stockholm-white-matcha-strawberry-8mg", brandId: "stockholm-white", name: "Stockholm White Matcha Strawberry Strong 8 mg", flavor: "Matcha & Strawberry", flavorCategory: "fruit", mgUnit: 8, mgGram: 16, count: 20, size: "Slim", netG: 10, origin: "Estonia", brandScale: "3 / 5 dots", markets: ["united-states"], url: "https://www.whitepouches.com/us/stockholm-white-matcha-strawberry-strong", sourceName: "WhitePouches: Stockholm White Matcha Strawberry Strong", sourceType: "retail-reference" },
  { id: "stockholm-white-licorice-root-12mg", brandId: "stockholm-white", name: "Stockholm White Licorice Root X-Strong 12 mg", flavor: "Licorice Root", flavorCategory: "spice", mgUnit: 12, mgGram: 20, count: 20, size: "Slim", netG: 12, brandScale: "5 / 5 dots (X-Strong)", markets: ["united-states"], url: "https://www.whitepouches.com/us/stockholm-white-licorice-root-x-strong", sourceName: "WhitePouches: Stockholm White Licorice Root X-Strong", sourceType: "retail-reference" },

  // Royal White (3 Slim SKUs, WhitePouches, 22 per can)
  { id: "royal-white-arctic-freeze-8-3mg", brandId: "royal-white", name: "Royal White Arctic Freeze Strong 8.3 mg", flavor: "Arctic Freeze Mint", flavorCategory: "mint", mgUnit: 8.3, mgGram: 16.5, count: 22, size: "Slim", netG: 11, brandScale: "Strong", markets: ["united-states"], url: "https://www.whitepouches.com/us/royal-white-arctic-freeze-strong-1-can", sourceName: "WhitePouches: Royal White Arctic Freeze Strong", sourceType: "retail-reference" },
  { id: "royal-white-black-currant-8-3mg", brandId: "royal-white", name: "Royal White Black Currant Strong 8.3 mg", flavor: "Black Currant", flavorCategory: "fruit", mgUnit: 8.3, mgGram: 16.5, count: 22, size: "Slim", netG: 11, brandScale: "Strong", markets: ["united-states"], url: "https://www.whitepouches.com/us/royal-white-black-currant-strong-1-can", sourceName: "WhitePouches: Royal White Black Currant Strong", sourceType: "retail-reference" },
  { id: "royal-white-cappuccino-8-3mg", brandId: "royal-white", name: "Royal White Cappuccino Strong 8.3 mg", flavor: "Cappuccino", flavorCategory: "coffee", mgUnit: 8.3, mgGram: 16.5, count: 22, size: "Slim", netG: 11, brandScale: "Strong", markets: ["united-states"], url: "https://www.whitepouches.com/us/royal-white-cappuccino-strong-1-can", sourceName: "WhitePouches: Royal White Cappuccino Strong", sourceType: "retail-reference" },
];

export const ngpProducts: Product[] = [
  ...perlzProducts,
  ...nicNacProducts,
  ...zynMeltsProducts,
  ...rogueGumProducts,
  ...pouchTuples.map(buildPouch),
];
