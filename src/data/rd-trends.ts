export type RdTrendItem = {
  id: string;
  title: { en: string; zh: string };
  signal: { en: string; zh: string };
  body: { en: string; zh: string };
  link: { href: string; en: string; zh: string };
  evidence: {
    kind: "patent" | "paper" | "product" | "review";
    label: string;
    url: string;
  }[];
};

export type RdPatentEntry = {
  pubNo: string;
  title: string;
  assignee: string;
  date: string;
  pillar: string;
  summary: { en: string; zh: string };
  url: string;
  note?: { en: string; zh: string };
};

export type RdPaperEntry = {
  pmid: string;
  pmcid?: string;
  doi: string;
  citation: string;
  title: string;
  finding: { en: string; zh: string };
  affiliation: { en: string; zh: string };
  isIndustry: boolean;
  url: string;
};

export type RdReviewEntry = {
  brand: string;
  source: string;
  date: string;
  summary: { en: string; zh: string };
  url: string;
};

export const rdTrends: RdTrendItem[] = [
  {
    id: "substrates",
    title: {
      en: "Substrate shift beyond cellulose",
      zh: "载体基质突破单一纤维素",
    },
    signal: {
      en: "Bioceramics & oat-fiber matrices",
      zh: "无机多孔陶瓷与植物纤维基质",
    },
    body: {
      en: "KLAR (SERATEK® porous calcium bioceramic) and NOAT (microplastic-free oat fiber, target pH 6.0–7.5) move past standard microcrystalline cellulose toward engineered pore release and lower gum irritation.",
      zh: "KLAR（SERATEK® 多孔钙基生物陶瓷）与 NOAT（零微塑料燕麦纤维，目标 pH 6.0–7.5）正推动载体从传统微晶纤维素转向孔隙控释与低刺激基质。",
    },
    link: { href: "/products?brand=klar", en: "KLAR records", zh: "查看 KLAR" },
    evidence: [
      { kind: "patent", label: "WO2023187223A1", url: "https://patents.google.com/patent/WO2023187223A1/en" },
      { kind: "patent", label: "WO2024246291A1", url: "https://patents.google.com/patent/WO2024246291A1/en" },
      { kind: "paper", label: "PMC13707332", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13707332/" },
    ],
  },
  {
    id: "dissolvables",
    title: {
      en: "Zero-waste fully dissolvable formats",
      zh: "全溶免弃微剂型渗透加速",
    },
    signal: {
      en: "Tablets, 7 mm pearls & ~0.1 mm films",
      zh: "速溶片、7 mm 微珠与 0.1 mm 薄膜",
    },
    body: {
      en: "ZYN Melts (1–2 mg tablets), JTI PERLZ (7 mm multilayer pearls, ~10–12 min dissolution), and ZAR AirPouch (~0.1 mm DuraPress oral films) eliminate spent-pouch waste and explore finer dosing tiers.",
      zh: "ZYN Melts（1–2 mg 全溶片）、JTI PERLZ（7 mm 多层缓释微珠，约 10–12 分钟溶尽）与 ZAR AirPouch（约 0.1 mm DuraPress 薄膜）正拓展免弃式与低剂量递送。",
    },
    link: { href: "/categories", en: "Taxonomy", zh: "查看分类体系" },
    evidence: [
      { kind: "patent", label: "US10799451B2", url: "https://patents.google.com/patent/US10799451B2/en" },
      { kind: "patent", label: "US20190174812A1", url: "https://patents.google.com/patent/US20190174812A1/en" },
      { kind: "review", label: "Vaping360 ZAR", url: "https://vaping360.com/vape-products/zar-nicotine-pouch/" },
    ],
  },
  {
    id: "kinetics",
    title: {
      en: "Coupled moisture, pH & sensory tuning",
      zh: "水分、pH 与感官释放协同调控",
    },
    signal: {
      en: "Fleece, FBN & sweetener balance",
      zh: "弹性膜、游离态比例与甜凉协同",
    },
    body: {
      en: "Under strength caps (Denmark 9 mg, Poland 20 mg/g), R&D combines layered non-woven fleece (on! PLUS, VELO), free-base pH tuning (inverted-U appeal), WS-3 cooling, and sweeteners to shape onset without raising nominal mg.",
      zh: "在丹麦 9 mg／波兰 20 mg/g 等限值下，研发通过多层无纺布（on! PLUS、VELO）、游离态 pH 调控（倒 U 型偏好效应）、WS-3 凉感剂与甜味剂优化释放曲线。",
    },
    link: { href: "/countries#regulations", en: "Policy limits", zh: "查看政策限值" },
    evidence: [
      { kind: "patent", label: "WO2021116884A1", url: "https://patents.google.com/patent/WO2021116884A1/en" },
      { kind: "paper", label: "PMC13220287", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13220287/" },
      { kind: "paper", label: "PMC12291100", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12291100/" },
    ],
  },
  {
    id: "compliance",
    title: {
      en: "Packaging structure & compliance rigor",
      zh: "容器结构创新与合规配方精简",
    },
    signal: {
      en: "Dual-chamber, bio-based & paper packs",
      zh: "双仓罐体、生物基与全纸包装",
    },
    body: {
      en: "SKU-level FDA PMTA/MRTP orders, EU excise monitoring, dual-compartment cans (VELO WRKS), hexagonal bio-based containers (VELO Shift), and recyclable paperboard boxes (NOAT) make packaging a core engineering lever.",
      zh: "逐 SKU 的 FDA 许可、欧盟消费税监测，以及 VELO WRKS 双仓双味罐、VELO Shift 六边形生物基罐与 NOAT 纸盒包装，使容器与合规成为核心竞争力。",
    },
    link: { href: "/brands", en: "Brand index", zh: "浏览品牌索引" },
    evidence: [
      { kind: "patent", label: "US12642292B2", url: "https://patents.google.com/patent/US12642292B2/en" },
      { kind: "patent", label: "US20260208925A1", url: "https://patents.google.com/patent/US20260208925A1/en" },
      { kind: "review", label: "Snubie NOAT", url: "http://chadizzy1.blogspot.com/2025/06/noat-nicotine-pouches-review-27-june.html" },
    ],
  },
];

export const rdPatents: RdPatentEntry[] = [
  {
    pubNo: "WO2023187223A1",
    title: "Nicotine formulations",
    assignee: "Emplicure AB (publ)",
    date: "2023-10-05",
    pillar: "生物陶瓷基质",
    summary: {
      en: "Porous calcium-based chemically bonded ceramic powder holding nicotine/salts inside pores for rapid oral release (SERATEK® / KLAR platform; US counterpart US20250280866A1).",
      zh: "多孔钙基化学键合陶瓷粉末负载尼古丁／盐实现快速口含释放（SERATEK®／KLAR 底层平台；美国同族 US20250280866A1）。",
    },
    url: "https://patents.google.com/patent/WO2023187223A1/en",
  },
  {
    pubNo: "WO2024246291A1",
    title: "Nicotine products",
    assignee: "Noat Sweden AB",
    date: "2024-12-05",
    pillar: "植物纤维基质",
    summary: {
      en: "Tobacco-free oral pouch formulations utilizing oat-fiber / oat-powder matrices for softer mouthfeel and sustained release control.",
      zh: "采用燕麦纤维／燕麦粉基质的无烟叶口含袋配方，优化口感与缓释表现。",
    },
    url: "https://patents.google.com/patent/WO2024246291A1/en",
  },
  {
    pubNo: "US11975514B2",
    title: "Carrier material layer",
    assignee: "Altria Client Services LLC",
    date: "2024-05-07",
    pillar: "弹性袋膜",
    summary: {
      en: "Composite pouch web combining an elastic layer and bonded support layer (cited on on! PLUS™ statutory patent marking).",
      zh: "将弹性层与粘合支撑层复合的袋材结构（列于 on! PLUS™ 法定专利标识清单）。",
    },
    url: "https://patents.google.com/patent/US11975514B2/en",
    note: {
      en: "Note: NICOSILK™ trademark itself is not named inside the abstract.",
      zh: "注：摘要未直接出现 NICOSILK™ 商标字样。",
    },
  },
  {
    pubNo: "US12295412B2",
    title: "Oral pouch product",
    assignee: "Altria Client Services LLC",
    date: "2025-05-13",
    pillar: "多相填充配方",
    summary: {
      en: "Dry cellulosic/water-soluble filler combined with a liquid glyceride oil phase carrying dissolved nicotine (on! PLUS™ marking list).",
      zh: "纤维素／水溶性干料与载溶尼古丁的甘油酯液相油脂复合填充配方（on! PLUS™ 专利清单）。",
    },
    url: "https://patents.google.com/patent/US12295412B2/en",
  },
  {
    pubNo: "WO2021116884A1",
    title: "Layered fleece for pouched product",
    assignee: "Nicoventures Trading Ltd. (BAT)",
    date: "2021-06-17",
    pillar: "多层无纺布",
    summary: {
      en: "Porous pouch built from ≥2 contacting nonwoven fleece layers to tune hydrophilicity/hydrophobicity and saliva transfer.",
      zh: "≥2 层贴合无纺布构成的多孔袋膜，调控亲疏水性及唾液渗透与活性物释放。",
    },
    url: "https://patents.google.com/patent/WO2021116884A1/en",
  },
  {
    pubNo: "US20210169138A1",
    title: "Fibrous fleece material",
    assignee: "Nicoventures Trading Ltd. (BAT)",
    date: "2021-06-10",
    pillar: "纤维无纺袋材",
    summary: {
      en: "Nonwoven fibrous blends (viscose, sisal, polyester) engineered for permeable oral pouches releasing water-soluble actives.",
      zh: "粘胶／剑麻／聚酯等无纺纤维共混袋材，用于水溶性活性成分透气释放。",
    },
    url: "https://patents.google.com/patent/US20210169138A1/en",
  },
  {
    pubNo: "WO2018197454A1",
    title: "A flavoured moist oral pouched nicotine product comprising triglyceride",
    assignee: "Swedish Match North Europe AB (PMI)",
    date: "2018-11-01",
    pillar: "湿型风味锁留",
    summary: {
      en: "Moist oral nicotine pouch incorporating triglycerides for aroma retention and controlled flavor release.",
      zh: "在湿型无烟叶口含袋中引入甘油三酯，用于风味滞留与释放调控。",
    },
    url: "https://patents.google.com/patent/WO2018197454A1/en",
  },
  {
    pubNo: "US10799451B2",
    title: "Nicotine formulation",
    assignee: "Nicoccino AB",
    date: "2020-10-13",
    pillar: "口含薄膜",
    summary: {
      en: "Water-soluble mucoadhesive alginate oral thin film pairing nicotine salt with an alkaline agent for rapid local free-base conversion.",
      zh: "水溶性黏附海藻酸盐口含薄膜，复配尼古丁盐与碱化剂在唾液中快速转化为游离态。",
    },
    url: "https://patents.google.com/patent/US10799451B2/en",
  },
  {
    pubNo: "US20190174812A1",
    title: "Solid oral nicotine formulation",
    assignee: "Fertin Pharma A/S (PMI)",
    date: "2019-06-13",
    pillar: "速溶口含片",
    summary: {
      en: "Pressed-powder orally disintegrating nicotine-salt tablet with pH regulator engineered to disintegrate <60 s and dissolve <90 s.",
      zh: "含 pH 调节剂的压制口腔崩解尼古丁盐片剂，目标 <60 s 崩解、<90 s 溶解。",
    },
    url: "https://patents.google.com/patent/US20190174812A1/en",
  },
  {
    pubNo: "US12642292B2",
    title: "Multi-compartment oral pouched product",
    assignee: "Nicoventures Trading Ltd. (BAT)",
    date: "2026-06-02",
    pillar: "分仓与容器",
    summary: {
      en: "Subdivided ≥2-compartment pouch separating compositions/release rates; companion container patent US20260208925A1 adds locking waste chamber.",
      zh: "≥2 分仓袋体实现差异化组分与释放速率；同司配套罐体专利 US20260208925A1（锁扣废袋仓）。",
    },
    url: "https://patents.google.com/patent/US12642292B2/en",
  },
];

export const rdLiterature: RdPaperEntry[] = [
  {
    pmid: "42941151",
    pmcid: "PMC13707332",
    doi: "10.3390/ma19204410",
    citation: "Engqvist H. Materials (Basel). 2026;19(20):4410",
    title: "The Physicochemical Principles Governing Nicotine Delivery from Oral Nicotine Pouches",
    finding: {
      en: "Review framing oral nicotine pouches as engineered drug-delivery matrices governed by moisture, aW, pH speciation, particle morphology, and alternative carriers.",
      zh: "系统综述口含袋作为递送系统的核心物化参数：水分、水分活度 aW、pH 形态分布、粒径形貌与新型替代载体。",
    },
    affiliation: { en: "Emplicure AB (industry-funded; shareholder)", zh: "企业资助：Emplicure AB（作者持股）" },
    isIndustry: true,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13707332/",
  },
  {
    pmid: "42243348",
    pmcid: "PMC13478309",
    doi: "10.1038/s41598-026-53537-w",
    citation: "Knopp MM, et al. Sci Rep. 2026;16(1):25582",
    title: "Development of a model to predict nicotine pharmacokinetics from oral nicotine pouches",
    finding: {
      en: "µDISS Profiler dissolution + dynamic pH profiling (ZYN 6 mg, DRYFT 7 mg, VELO 4 mg) predicts clinical AUC, Cmax, and Tmax.",
      zh: "基于 µDISS 溶出与动态 pH 曲线建立预测模型，拟合 ZYN / DRYFT / VELO 的临床 AUC、Cmax 与 Tmax。",
    },
    affiliation: { en: "Bioneer / Univ. of Copenhagen + 5 Altria authors", zh: "联合研究（含 5 位 Altria 作者）" },
    isIndustry: true,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13478309/",
  },
  {
    pmid: "42159066",
    pmcid: "PMC13220287",
    doi: "10.1111/add.70475",
    citation: "Han DH, et al. Addiction. 2026 (Epub May 20)",
    title: "Effects of nicotine concentration and pH on nicotine pouch appeal and sensory experience",
    finding: {
      en: "N=73 randomized crossover (20 ZYN & on! SKUs): higher mg lowered smoothness (−7.72) & raised harshness (+7.21); inverted-U pH curve for appeal & sweetness.",
      zh: "N=73 双盲交叉试验（20 款 ZYN / on!）：高剂量降低柔和度并增加刺激感；pH 对主观偏好与甜感呈倒 U 型曲线。",
    },
    affiliation: { en: "Independent · Emory University", zh: "独立学术 · 埃默里大学" },
    isIndustry: false,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13220287/",
  },
  {
    pmid: "40598715",
    pmcid: "PMC12291100",
    doi: "10.1111/add.70114",
    citation: "Keller-Hamilton B, et al. Addiction. 2025",
    title: "Examining the role of freebase nicotine in oral nicotine pouches vs. moist snuff",
    finding: {
      en: "N=62, 30 min use: Rogue 5.1 mg (27.4% FBN) reached 7.1 ng/mL vs ZYN 5.0 mg (70.2% FBN) at 14.8 ng/mL vs moist snuff 12.3 ng/mL.",
      zh: "N=62，30 分钟使用后血浆峰值：低游离态 Rogue（27.4%）7.1 ng/mL，高游离态 ZYN（70.2%）14.8 ng/mL，湿鼻烟 12.3 ng/mL。",
    },
    affiliation: { en: "Independent · Ohio State University", zh: "独立学术 · 俄亥俄州立大学" },
    isIndustry: false,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12291100/",
  },
  {
    pmid: "39542719",
    pmcid: "PMC12075619",
    doi: "10.1136/tc-2024-058914",
    citation: "Tran H, et al. Tob Control. 2026;35(2):161–167",
    title: "Total and unprotonated (freebase) nicotine content in oral 'tobacco-free' nicotine products",
    finding: {
      en: "70 US TFN products across 5 formats: pH 4.68–9.49; free-base 0.045%–96.7% (pouches highest 2.15–16.8 mg/g; lozenges lowest).",
      zh: "检测美国 5 类 70 款无烟草制品：pH 跨度 4.68–9.49，游离态占比 0.045%–96.7%（袋装最高，含片最低）。",
    },
    affiliation: { en: "Independent · U.S. CDC", zh: "独立机构 · 美国疾控中心 CDC" },
    isIndustry: false,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12075619/",
  },
  {
    pmid: "41579531",
    doi: "10.1016/j.drugalcdep.2026.113050",
    citation: "Staaf M, et al. Drug Alcohol Depend. 2026;279:113050",
    title: "Effect of flavor on PK and subjective parameters for dry and moist nicotine pouches",
    finding: {
      en: "Two 9-way crossover trials (dry 6 mg vs moist 9 mg): Cmax 12.08–15.07 ng/mL, Tmax ~60 min; flavor did not alter dry PK, stronger liking shift in moist.",
      zh: "两组 9 交叉临床（干 6 mg vs 湿 9 mg）：Cmax 12.08–15.07 ng/mL；口味未显著改变干袋 PK，湿袋偏好差异更明显。",
    },
    affiliation: { en: "Industry · Swedish Match North Europe AB (PMI)", zh: "企业研究 · Swedish Match（PMI）" },
    isIndustry: true,
    url: "https://pubmed.ncbi.nlm.nih.gov/41579531/",
  },
  {
    pmid: "40781988",
    pmcid: "PMC12709140",
    doi: "10.1002/jcph.70090",
    citation: "Azzopardi D, et al. J Clin Pharmacol. 2026;66(1):e70090",
    title: "Effect of oral nicotine pouches used for different durations on plasma PK",
    finding: {
      en: "At 30 min: 43.7% (11 mg) vs 36.9% (20 mg) nicotine extracted; only 1.8% recovered in expelled saliva.",
      zh: "30 分钟时提取率 43.7%（11 mg）与 36.9%（20 mg）；吐出唾液中仅检回约 1.8%。",
    },
    affiliation: { en: "Industry · BAT", zh: "企业研究 · 英美烟草 BAT" },
    isIndustry: true,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12709140/",
  },
  {
    pmid: "39656927",
    pmcid: "PMC12466937",
    doi: "10.1093/ntr/ntae293",
    citation: "Jabba SV, et al. Nicotine Tob Res. 2026;28(2):223–229",
    title: "Artificial Sweeteners in US-Marketed Oral Nicotine Pouch Products",
    finding: {
      en: "LC-MS of US ZYN, on!, VELO: acesulfame-K ~0.3–0.9 mg/pouch; VELO sucralose ~0.6–1.2 mg/pouch rising with nicotine strength.",
      zh: "LC-MS 检测美版 ZYN / on! / VELO：安赛蜜约 0.3–0.9 mg/袋，VELO 三氯蔗糖约 0.6–1.2 mg/袋且随强度增加。",
    },
    affiliation: { en: "Independent · Duke Univ. / Yale YCSTP", zh: "独立学术 · 杜克大学／耶鲁" },
    isIndustry: false,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12466937/",
  },
];

export const rdReviews: RdReviewEntry[] = [
  {
    brand: "NOAT",
    source: "Snubie",
    date: "2025-06-27",
    summary: {
      en: "Moderately moist (coconut-derived VG), soft mouthfeel, minimal gum sting consistent with pH 6.0–7.5; flat recyclable cardboard box with dual-side sliding catch drawer.",
      zh: "椰源 VG 中等湿润度，触感柔和、牙龈刺激较轻（与中性 pH 6.0–7.5 目标一致）；扁平可回收纸盒配双向抽拉废袋仓。",
    },
    url: "http://chadizzy1.blogspot.com/2025/06/noat-nicotine-pouches-review-27-june.html",
  },
  {
    brand: "on! PLUS",
    source: "Vaping360",
    date: "2025-12",
    summary: {
      en: "Moves from classic on! dry mini to larger slim moist mesh (NICOSILK), softer fit, faster initial release; round child-resistant can with disposal lid.",
      zh: "由经典干式迷你袋转向大尺寸湿润弹性网布（NICOSILK），贴合度更软、起效更快；配儿童安全圆罐与废袋仓。",
    },
    url: "https://vaping360.com/vape-news/fda-authorizes-first-nicotine-pouches-under-fast-track-program/",
  },
  {
    brand: "ZAR AirPouch",
    source: "Vaping360",
    date: "2025",
    summary: {
      en: "Paper-thin (~0.1 mm) dry oral film with minimal lip bulk and mild initial release; lacks the traditional plush pouch cushion feel.",
      zh: "约 0.1 mm 干式超薄口含膜，隐蔽性极强、起效温和；取舍在于缺少传统纤维袋体的饱满贴合感。",
    },
    url: "https://vaping360.com/vape-products/zar-nicotine-pouch/",
  },
  {
    brand: "Rogue",
    source: "Vaping360",
    date: "2024",
    summary: {
      en: "Plumper pouch (~0.675 g, 13.5 g/20-can) than dry minis with soft fill; heavy sweetener/flavor load noted as harsher on sensitive gums for some reviewers.",
      zh: "单袋偏饱满（13.5 g／20 袋，约 0.675 g），比干式迷你袋更柔软；部分评测指出较高香精与甜味剂对敏感牙龈略显刺激。",
    },
    url: "https://vaping360.com/reviews/rogue-nicotine-pouches-review/",
  },
  {
    brand: "LOOP",
    source: "Vaping360",
    date: "2024",
    summary: {
      en: "Higher moisture than ultra-dry pouches yields faster onset and mild drip; soft slim fit with flexible LaunchPad catch lid.",
      zh: "较超干袋更高的含水量带来更快起效与轻微汁感；细长软袋配弹性废袋仓顶盖。",
    },
    url: "https://vaping360.com/vape-products/loop-nicotine-pouches/",
  },
  {
    brand: "ICEBERG",
    source: "Snubie",
    date: "2025-04",
    summary: {
      en: "Light/medium lines are semi-moist slim; standard/high lines (up to 50 mg/g) are high-moisture with quick release and sharp oral sting.",
      zh: "低中强度为半湿细长袋；常规与超高强度线（最高 50 mg/g）高湿快释，口腔刺激强烈。",
    },
    url: "http://chadizzy1.blogspot.com/2025/04/iceberg-light-strength-nicotine-pouches.html",
  },
  {
    brand: "PERLZ",
    source: "2FIRSTS / Haypp UK",
    date: "2026-08",
    summary: {
      en: "7 mm multilayer dissolvable pearl placed sublingually (~10–12 min dissolution, no disposal); 30-pearl click dispenser (8 g) and 10-pearl flat sachet (2.6 g).",
      zh: "7 mm 多层全溶微珠，舌下含化约 10–12 分钟无废袋残留；提供 30 粒按压盒（8 g）与 10 粒便携袋（2.6 g）。",
    },
    url: "https://www.2firsts.com/news/product--jti-introduces-fully-dissolvable-perlz-nicotine-pearls-in-uk-expands-range-from-30-pearl-dispensers-to-10-pearl-sachets",
  },
];
