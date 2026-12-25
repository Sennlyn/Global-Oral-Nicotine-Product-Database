import type { Locale } from "@/lib/i18n";

type Text = Record<Locale, string>;
type MilestoneKind = "brand" | "format" | "medicine" | "regulation";
export type HomeMilestone = {
  id: string; date: string; dateLabel: Text; kind: MilestoneKind;
  title: Text; description: Text; source: string; publisher: string;
};
export type HomeNews = Omit<HomeMilestone, "kind"> & { type: Text };

const text = (en: string, zh: string): Text => ({ en, zh });
const milestone = (id: string, date: string, kind: MilestoneKind, title: Text, description: Text, source: string, publisher = "Swedish Match"): HomeMilestone => ({
  id, date, dateLabel: text(date, date), kind, title, description, source, publisher,
});
export const HOME_UPDATES_CHECKED = "2026-12-25";
export const milestoneKinds: Record<MilestoneKind, Text> = {
  brand: text("Brand history", "品牌沿革"),
  format: text("Format & packaging", "形态与包装"),
  medicine: text("Nicotine replacement medicine", "尼古丁替代药品"),
  regulation: text("Regulatory milestone", "监管里程碑"),
};

const canHistory = "https://news.cision.com/swedish-match/r/congratulations---the-round-snus-can-is-turning-40-,c368712";
const rapeHistory = "https://www.mynewsdesk.com/se/swedishmatch/pressreleases/bubblig-goeteborgare-fyller-100-aar-ny-xr-goeteborgs-rape-sparkling-2860870";
const nicoretteHistory = "https://www.nicorette.co.uk/about-nicorette";
const zynHistory = "https://www.zyn.com/gb/en/blog/when-were-nicotine-pouches-invented.html";
const generalOrders = "https://www.fda.gov/tobacco-products/advertising-and-promotion/swedish-match-usa-inc-modified-risk-tobacco-product-mrtp-applications-general-snus-products";
const zynPmta = "https://www.fda.gov/news-events/press-announcements/fda-authorizes-marketing-20-zyn-nicotine-pouch-products-after-extensive-scientific-review";

// Ordered newest-first so the latest year appears on the far left of the timeline.
export const homeMilestones: HomeMilestone[] = [
  milestone("eu-excise-2026", "2026-12-11", "regulation", text("EU Council includes pouches in excise framework", "欧盟理事会将尼古丁袋纳入统一消费税与监测框架"),
    text("EU finance ministers agreed to revise the Tobacco Taxation Directive, bringing nicotine pouches into the common EU excise and monitoring system while preserving national tax rate flexibility.", "欧盟财长理事会就修订《烟草税指令》达成一致，首次将尼古丁袋纳入欧盟统一消费税与流向监测框架，具体税率暂由各成员国自行确定。"),
    "https://www.consilium.europa.eu/en/press/press-releases/2026/12/11/taxation-council-agrees-new-rules-for-tobacco-and-nicotine-products/", "Council of the EU"),
  milestone("velo-pmta", "2026-10-30", "regulation", text("24 Velo Mini Pouch specifications receive PMTA orders", "24 款 Velo Mini 规格获 FDA 上市许可"),
    text("FDA authorized 24 Velo Mini Pouch and Velo Mini Pouch 2 products (all 4 mg) from Modoral Brands Inc., bringing total FDA-authorized nicotine pouch SKUs to 67.", "FDA 通过 PMTA 授权 Modoral Brands Inc. 旗下 24 款 Velo Mini Pouch 及 Velo Mini Pouch 2 产品（均为 4 毫克），使美国获批尼古丁袋增至 67 款。"),
    "https://www.fda.gov/tobacco-products/ctp-newsroom/fda-authorizes-marketing-24-velo-nicotine-pouches", "FDA"),
  milestone("uk-under-18-ban", "2026-10-29", "regulation", text("UK enforces under-18 sales ban on nicotine pouches", "英国实施尼古丁袋未成年人禁售及赠品禁令"),
    text("Measures under the UK Tobacco and Vapes Act took effect, making sales of nicotine pouches, strips, and pearls to under-18s illegal alongside free samples and promotional giveaways.", "英国《烟草与电子烟法案》配套措施生效，禁止向 18 岁以下人员销售尼古丁袋、贴片和珠粒等非药用尼古丁产品，并禁止免费派样与促销赠品。"),
    "https://www.gov.uk/government/news/under-18-sales-ban-extended-to-nicotine-products-and-all-vapes", "GOV.UK / DHSC"),
  milestone("zyn-ultra", "2026-08-21", "regulation", text("Eleven ZYN ULTRA specifications are authorized", "十一款 ZYN ULTRA 规格获上市许可"),
    text("FDA authorized eleven ZYN ULTRA products from Swedish Match USA: ten 9 mg specifications and Smooth 11 mg, expanding the set of individually reviewed nicotine pouches.", "FDA 授权 Swedish Match USA 的十一款 ZYN ULTRA 产品上市，包括十款 9 毫克规格及 Smooth 11 毫克，扩展了经过逐项审查的尼古丁袋范围。"),
    "https://www.fda.gov/tobacco-products/ctp-newsroom/fda-authorizes-11-new-nicotine-pouches", "FDA"),
  milestone("on-new-flavors", "2026-08-04", "regulation", text("Four on! flavor specifications are authorized", "四款 on! 口味规格获上市许可"),
    text("FDA authorized Rich Berry 2 mg, Cappuccino 2 mg and 4 mg, and Autumn Spice 2 mg from Helix Innovations. Authorization follows the exact flavor and dose, not the whole brand.", "FDA 授权 Helix Innovations 的 Rich Berry 2 毫克、Cappuccino 2 毫克和 4 毫克，以及 Autumn Spice 2 毫克上市；许可对应具体口味和剂量，不能推广到整个品牌。"),
    "https://www.fda.gov/tobacco-products/ctp-newsroom/pilot-program-update-fda-authorizes-4-new-nicotine-pouches", "FDA"),
  milestone("zyn-mrtp", "2026-06-30", "regulation", text("ZYN receives specified modified-risk orders", "ZYN 获指定改良风险宣传许可"),
    text("FDA granted modified-risk orders for the 20 named ZYN 3 mg and 6 mg pouches. The permission covers specified wording and does not extend to every ZYN strength or product.", "FDA 对列名的 20 款 ZYN 3 毫克和 6 毫克尼古丁袋授予改良风险许可，允许使用指定措辞；这不延伸至 ZYN 的所有浓度或其他产品。"),
    "https://www.fda.gov/tobacco-products/ctp-newsroom/fda-authorizes-20-zyn-nicotine-pouches-be-marketed-specific-modified-risk-claim", "FDA"),
  milestone("zyn-pmta", "2025-01-16", "regulation", text("First U.S. nicotine pouch marketing orders", "美国首次授权尼古丁袋上市"),
    text("FDA authorized 20 ZYN products: ten varieties in 3 mg and 6 mg. This was the first FDA nicotine pouch marketing authorization and did not authorize reduced-risk claims at that time.", "FDA 授权 20 款 ZYN 产品上市，即十种口味的 3 毫克和 6 毫克规格。这是 FDA 首次授权尼古丁袋上市，当时的许可并不允许改良风险宣传声明。"),
    zynPmta, "FDA"),
  milestone("general-renewal", "2024-11-07", "regulation", text("General's modified-risk orders are renewed", "General 改良风险许可续期"),
    text("FDA renewed the orders for eight General snus products until November 7, 2032. The renewal retains the specified claim and product scope.", "FDA 对八款 General snus 产品的改良风险许可续期至 2032 年 11 月 7 日；指定宣传声明和具体产品范围继续适用。"),
    generalOrders, "FDA"),
  milestone("synthetic-nicotine", "2022-04-14", "regulation", text("U.S. authority covers nicotine from any source", "美国监管权限扩展至任何来源尼古丁"),
    text("A federal law took effect clarifying FDA authority over tobacco products containing nicotine from any source, including synthetic nicotine. Non-tobacco origin does not itself exempt a product.", "美国联邦法律生效，明确 FDA 对含任何来源尼古丁的烟草产品拥有监管权限，包括合成尼古丁；非烟草来源本身不再构成监管豁免。"),
    "https://www.fda.gov/tobacco-products/ctp-newsroom/requirements-products-made-non-tobacco-nicotine-take-effect-april-14", "FDA"),
  milestone("general-mrtp", "2019-10-22", "regulation", text("General receives modified-risk orders", "General 获改良风险宣传许可"),
    text("FDA issued its first modified-risk orders for eight General snus products. The orders permitted a specific comparison with cigarettes, applying only to the named products.", "FDA 首次对八款 General snus 产品发出改良风险许可，允许使用针对卷烟的指定比较声明；许可仅适用于列名产品，不是对整个 snus 类别的认定。"),
    generalOrders, "FDA"),
  milestone("zyn-sweden", "2016", "brand", text("ZYN enters Sweden", "ZYN 在瑞典推出"),
    text("The brand's official history records its first Swedish marketing in 2016 and wider U.S. distribution that year. Launch history does not establish current permission in every market.", "ZYN 官方历史记录其于 2016 年首次在瑞典销售，同年也扩展至更多美国州；历史上市记录与今天各市场的监管许可分别判断。"),
    zynHistory, "ZYN"),
  milestone("general-pmta", "2015-11-10", "regulation", text("General snus receives U.S. PMTA orders", "General snus 获美国 PMTA 上市许可"),
    text("FDA issued marketing orders for eight specified General snus products through the PMTA pathway. The later permission to make modified-risk claims required a separate review.", "FDA 通过 PMTA 路径对八款具体 General snus 产品发出上市许可；后来允许使用改良风险宣传声明，仍需另行审查，不能与上市许可混同。"),
    generalOrders, "FDA"),
  milestone("zyn-us", "2014", "brand", text("ZYN launches initially in Colorado", "ZYN 在美国科罗拉多州初步推出"),
    text("ZYN's official brand history dates its initial U.S. launch to Colorado in 2014. The pouches contain tobacco-derived nicotine without tobacco leaf.", "ZYN 官方品牌历史记载其于 2014 年先在美国科罗拉多州推出；产品使用烟草来源尼古丁，但不含烟叶，体现从含烟草袋到无烟叶尼古丁袋的变化。"),
    zynHistory, "ZYN"),
  milestone("gothiatek", "2000", "format", text("GOTHIATEK quality standard is introduced", "GOTHIATEK 企业质量标准启用"),
    text("Swedish Match has applied GOTHIATEK to its snus since 2000, setting company requirements for raw materials and production. It is a manufacturer standard, not a market authorization.", "Swedish Match 自 2000 年起对其 snus 应用 GOTHIATEK，规定原料和生产方面的企业质量要求；这是制造商标准，不是产品上市许可。"),
    "https://www.swedishmatch.com/Our-business/"),
  milestone("white-portion", "1998", "format", text("White Portion emerges", "White Portion 形态推出"),
    text("Swedish Match identifies Göteborgs Rapé as its first White product in 1998. White Portion is a tobacco snus format and should not be confused with tobacco-leaf-free nicotine pouches.", "Swedish Match 记载 Göteborgs Rapé 于 1998 年成为其首款 White 产品。White Portion 是含烟草 snus 的袋装形态，不能与后来的无烟叶尼古丁袋混为一类。"),
    rapeHistory),
  milestone("catch", "1984", "format", text("Catch expands portion flavors", "Catch 拓展袋装 snus 口味"),
    text("Catch Licorice launched in 1984. Swedish Match describes it as the first portion snus with a non-traditional snus flavor on the Swedish market.", "Catch Licorice 于 1984 年推出。Swedish Match 将其描述为瑞典市场首款具有非传统 snus 风味的预分装产品，甘草味成为产品差异化的一个节点。"),
    "https://www.mynewsdesk.com/se/swedishmatch/pressreleases/foersta-smaksatta-snuset-stoersta-smaksatta-snusvarumaerket-1062959"),
  milestone("gum-uk", "1980", "medicine", text("Nicorette is registered in the UK", "Nicorette 在英国注册为药品"),
    text("Nicorette records UK medicine registration in 1980. This medicinal status is distinct from tobacco or consumer nicotine pouch marketing rules.", "Nicorette 官方历史记载其于 1980 年在英国注册为药品。尼古丁替代药品的许可路径与烟草及消费型尼古丁袋的上市规则不同。"),
    nicoretteHistory, "Nicorette"),
  milestone("gum-switzerland", "1978", "medicine", text("Nicotine gum launches in Switzerland", "尼古丁口香糖在瑞士推出"),
    text("After years of development, Nicorette nicotine gum became available to consumers in Switzerland in 1978, bringing a measured oral nicotine medicine to market.", "经过多年研发，Nicorette 尼古丁口香糖于 1978 年在瑞士推出，将具有规定剂量的口腔尼古丁替代药品带入市场。"),
    nicoretteHistory, "Nicorette"),
  milestone("portion", "1973", "format", text("Portion snus arrives", "预分装 snus 面世"),
    text("Swedish Match records the launch of its first portion-packed snus in Sweden. Tobacco was supplied in ready-to-use pouches rather than loose material shaped by the user.", "Swedish Match 记载首款预分装 snus 于 1973 年在瑞典推出。烟草被装入可直接使用的小袋，使用者不再需要自行把散装烟草捏成单份。"),
    "https://www.swedishmatch.com/globalassets/reports/annual-reports/2021_swedishmatchannualreport_interactive_en.pdf"),
  milestone("gum-research", "1967", "medicine", text("Nicotine gum research begins", "尼古丁口香糖研发构想提出"),
    text("Nicorette's history credits Claes Lundgren and Stephan Lichtneckert in Sweden with the idea of nicotine chewing gum to address withdrawal, beginning a separate medicinal development path.", "Nicorette 史料记载，瑞典医生 Claes Lundgren 和 Stephan Lichtneckert 提出用含尼古丁口香糖缓解戒断症状的构想，开启区别于消费型烟草的药品研发路径。"),
    nicoretteHistory, "Nicorette"),
  milestone("round-can", "1967", "format", text("The round snus can arrives", "圆形 snus 罐面世"),
    text("Svenska Tobaks AB introduced round paper cans with metal lids, replacing familiar oval packs. Brand colors helped distinguish General, Ettan and Grov.", "Svenska Tobaks AB 推出配金属盖的圆形纸罐，改变此前常见的椭圆包装，并用不同配色区分 General、Ettan 和 Grov 等品牌。"),
    canHistory),
  milestone("rape", "1919", "brand", text("Göteborgs Rapé becomes a brand", "Göteborgs Rapé 品牌成立"),
    text("Swedish Match dates the brand to 1919, while tracing its blends to Gothenburg harbor in the 1850s. The brand later became a platform for new portion formats.", "Swedish Match 记载该品牌成立于 1919 年，并将其调配传统追溯至 19 世纪 50 年代的哥德堡港；后来该品牌也用于推出新的袋装形态。"),
    rapeHistory),
  milestone("monopoly-packaging", "1915", "format", text("Swedish snus packaging is standardized", "瑞典 snus 包装趋于统一"),
    text("The Swedish tobacco monopoly rationalized producers' packaging. Oval 50 g and 100 g cans and a square 250 g package became established formats.", "瑞典烟草专卖制度建立后，不同生产者的包装被整合，采用 50 克、100 克椭圆罐及 250 克方形包装，体现散装 snus 的早期包装规格化。"),
    canHistory),
  milestone("general", "1866", "brand", text("General's recipe takes shape", "General 配方形成"),
    text("Johan A. Boman developed the General recipe in 1866. The manufacturer's history describes selected tobacco with bergamot oil, a flavor identity retained as the range expanded.", "Johan A. Boman 于 1866 年开发 General 配方。制造商史料记载其以精选烟草和佛手柑油形成风味特征，之后逐步扩展为多个产品规格。"),
    "https://www.mynewsdesk.com/se/swedishmatch/pressreleases/general-787855"),
  milestone("ettan", "1822", "brand", text("Ettan is established", "Ettan 品牌创立"),
    text("Swedish Match dates Ettan to 1822, documenting one of the long-running brands of loose Swedish snus.", "Swedish Match 将 Ettan 的创立年份记为 1822 年；这一散装瑞典 snus 品牌延续至今，是观察传统产品演变的早期节点。"),
    "https://www.swedishmatch.com/globalassets/reports/annual-reports/2005_annualreport_en.pdf"),
];

// Focused strictly on oral NGP product directions, novel substrates, and format evolution.
// All regulatory, tax, and PMTA/MRTP notices live in src/data/country-regulations.ts (/countries).
export const homeNews: HomeNews[] = [
  {
    id: "ktng-loop-korea-2026",
    date: "2026-12-04",
    dateLabel: text("4 December 2026", "2026 年 12 月 4 日"),
    type: text("MARKET ENTRY", "渠道与出海"),
    title: text(
      "KT&G launches Swedish-made LOOP pouches at Incheon Airport",
      "KT&G 于仁川机场免税店推出瑞典产 LOOP 尼古丁袋",
    ),
    description: text(
      "Following its joint acquisition of Another Snus Factory with Altria, KT&G rolled out LOOP oral nicotine pouches across duty-free counters at Incheon International Airport as part of a broader global expansion plan.",
      "继与 Altria 联合收购 Another Snus Factory 后，KT&G 将瑞典制造的 LOOP 口含袋引入韩国仁川国际机场免税渠道，加快全球市场布局。",
    ),
    source: "https://tobaccoreporter.com/2026/12/04/ktg-launches-loop-pouches-in-south-korea/",
    publisher: "Tobacco Reporter",
  },
  {
    id: "velo-wrks-dual-can-2026",
    date: "2026-11-02",
    dateLabel: text("2 November 2026", "2026 年 11 月 2 日"),
    type: text("PACKAGING INNOVATION", "容器结构"),
    title: text(
      "BAT unveils VELO WRKS dual-compartment, two-flavor can in Sweden",
      "BAT 在瑞典推出 VELO WRKS 双仓双味罐体结构",
    ),
    description: text(
      "BAT debuted VELO WRKS in Sweden as a concept-testing platform, packing two distinct flavors inside a single split-compartment can (20 slim pouches total at 8 mg nicotine).",
      "BAT 在瑞典上线 VELO WRKS 概念测试系列，首次采用单罐双仓结构并置两种独立风味（整罐 20 袋细长型，8 mg/袋）。",
    ),
    source:
      "https://tobaccoreporter.com/2026/11/02/bat-launches-dual-flavor-velo-pouches-in-sweden/",
    publisher: "Tobacco Reporter",
  },
  {
    id: "zyn-beyond-sweden-2026",
    date: "2026-11",
    dateLabel: text("November 2026", "2026 年 11 月"),
    type: text("LIMITED RELEASE", "风味与设计"),
    title: text(
      "ZYN BEYOND introduces numbered 9 mg cocktail-inspired series",
      "ZYN BEYOND 推出编号限量 9 mg 特调风味系列",
    ),
    description: text(
      "Swedish Match rolled out ZYN BEYOND Limited Edition (LTD Drop 001: Cherioni and Orangino, 9 mg) in Sweden, pairing numbered retro-graphic tins with higher-strength fruit-inspired blends.",
      "Swedish Match 在瑞典推出 ZYN BEYOND 限量系列（LTD Drop 001 含 Cherioni 与 Orangino 两款 9 mg 规格），采用编号包装切入特调风味细分场景。",
    ),
    source:
      "https://www.2firsts.com/news/product--pmis-zyn-launches-beyond-limited-edition-series-in-sweden-with-two-9mg-nicotine-pouches",
    publisher: "2FIRSTS",
  },
  {
    id: "pmi-aurora-campus-2026",
    date: "2026-07",
    dateLabel: text("July 2026", "2026 年 7 月"),
    type: text("MANUFACTURING", "产能与工艺"),
    title: text(
      "PMI opens $1.2B ZYN manufacturing campus in Aurora, Colorado",
      "PMI 美国奥罗拉 12 亿美元 ZYN 生产基地投产",
    ),
    description: text(
      "PMI U.S. began commercial ZYN production at its 780,000-square-foot greenfield facility in Colorado to expand domestic supply capacity and export output.",
      "PMI 美国业务部门在科罗拉多州奥罗拉启用 78 万平方英尺新建工厂并启动商业化 ZYN 生产，扩大北美及出口供应能力。",
    ),
    source:
      "https://www.pmi.com/investor-relations/press-releases-and-events/press-releases-overview/press-release-details?newsId=30311",
    publisher: "PMI",
  },
  {
    id: "al-fakher-pouches-2026",
    date: "2026",
    dateLabel: text("2026", "2026 年"),
    type: text("CATEGORY EXPANSION", "跨品类入局"),
    title: text(
      "Al Fakher enters tobacco-free oral nicotine pouches (4 & 8 mg)",
      "Al Fakher 跨界推出 4 mg 与 8 mg 无烟草口含袋",
    ),
    description: text(
      "Waterpipe brand Al Fakher expanded into modern oral formats with tobacco-free nicotine pouches spanning heritage-inspired flavor profiles in 4 mg and 8 mg strengths.",
      "传统水烟品牌 Al Fakher 拓展口含产品线，推出延续经典风味调性的 4 mg 与 8 mg 无烟草尼古丁袋。",
    ),
    source:
      "https://www.alfakher.com/blog/al-fakher-nicotine-pouches-tradition-reimagined-4n274",
    publisher: "Al Fakher",
  },
  {
    id: "velo-shift-bio-can-2026",
    date: "2026",
    dateLabel: text("2026", "2026 年"),
    type: text("ERGONOMICS & PACKAGING", "工学与减塑"),
    title: text(
      "VELO Shift debuts hexagonal bio-based can and reshaped pouch",
      "VELO Shift 采用六边形生物基罐体与改良袋型",
    ),
    description: text(
      "BAT highlighted VELO Shift within its oral innovation lineup, combining a hexagonal bio-based container with an updated pouch geometry engineered for gum-line fit.",
      "BAT 在口含创新平台中展示 VELO Shift，结合六边形生物基材料罐体与贴合牙龈弧度的新袋型设计。",
    ),
    source: "https://www.bat.com/brands-and-innovation/velo",
    publisher: "BAT",
  },
  {
    id: "on-plus-nationwide-2026",
    date: "2026-03-23",
    dateLabel: text("23 March 2026", "2026 年 3 月 23 日"),
    type: text("POUCH MATERIAL", "袋膜材质"),
    title: text(
      "on! PLUS expands nationwide with NICOSILK fabric & new flavors",
      "on! PLUS 全国铺货，采用 NICOSILK 袋膜与内置废袋仓",
    ),
    description: text(
      "Helix Innovations rolled out on! PLUS nationally across U.S. retail with proprietary NICOSILK flexible fleece material, a built-in disposal compartment, and subsequent Blueberry Mint and Mango Pineapple additions.",
      "Helix Innovations 启动 on! PLUS 全美铺货，采用 NICOSILK 弹性纤维袋膜并集成顶部废袋仓，年内续推蓝莓薄荷与芒果菠萝口味。",
    ),
    source:
      "https://investor.altria.com/press-releases/news-details/2026/on-PLUS-Expands-Nationwide-Retail-Availability/default.aspx",
    publisher: "Altria / Helix Innovations",
  },
  {
    id: "zyn-melts-uk",
    date: "2026",
    dateLabel: text("2026", "2026 年"),
    type: text("DISSOLVABLE TABLET", "可溶片剂"),
    title: text(
      "ZYN Melts extends the brand into fully dissolving tablets",
      "ZYN Melts 推出免弃式全可溶口腔片剂",
    ),
    description: text(
      "In the UK, ZYN expanded beyond remove-and-discard pouches into 1 mg and 2 mg oral tablets placed under the upper lip that dissolve completely without residual pouch waste.",
      "ZYN 在英国从传统袋装延伸至 1 mg 与 2 mg 全可溶口腔片剂，含于上唇即可完全溶解，无需吐出废袋。",
    ),
    source: "https://www.zyn.com/gb/en/",
    publisher: "ZYN UK",
  },
  {
    id: "klar-seratek-bioceramic",
    date: "2025-11-18",
    dateLabel: text("18 November 2025", "2025 年 11 月 18 日"),
    type: text("MATRIX TECHNOLOGY", "基质技术"),
    title: text(
      "KLAR scales SERATEK® calcium bioceramic pouch matrix",
      "KLAR 推进 SERATEK® 钙基生物陶瓷基质应用",
    ),
    description: text(
      "Emplicure highlighted growing UK adoption of KLAR pouches built on its patented SERATEK® calcium-based bioceramic matrix, engineered as an alternative to conventional cellulose fillers.",
      "Emplicure 披露 KLAR 品牌在英国市场拓展，其专利 SERATEK® 钙基生物陶瓷基质替代传统纤维素填充体系。",
    ),
    source:
      "https://www.globenewswire.com/news-release/2025/11/18/3189900/0/en/the-discreet-new-habit-interest-in-nicotine-pouches-surges-in-britain.html",
    publisher: "GlobeNewswire / Emplicure",
  },
  {
    id: "perlz-dissolvable-pearls",
    date: "2025",
    dateLabel: text("2025", "2025 年"),
    type: text("DISSOLVABLE PEARL", "口溶珠"),
    title: text(
      "PERLZ introduces multilayer dissolvable nicotine pearls in UK",
      "PERLZ 在英国推出多层可溶口溶珠与便携袋装",
    ),
    description: text(
      "Developed with 7 mm multilayered xylitol/maltitol dissolution architecture (10–12 minutes), PERLZ expanded from 30-pearl click dispensers to pocket-sized 10-pearl sachets.",
      "采用 7 mm 多层木糖醇／麦芽糖醇缓释可溶结构（约 10–12 分钟溶尽），产品包装由 30 粒按压盒拓展至 10 粒便携袋。",
    ),
    source:
      "https://www.2firsts.com/news/product--jti-introduces-fully-dissolvable-perlz-nicotine-pearls-in-uk-expands-range-from-30-pearl-dispensers-to-10-pearl-sachets",
    publisher: "2FIRSTS / PERLZ",
  },
  {
    id: "zar-airpouch-film",
    date: "2025-05",
    dateLabel: text("May 2025", "2025 年 5 月"),
    type: text("ORAL FILM", "超薄口含膜"),
    title: text(
      "ZAR AirPouch rolls out sub-millimeter DuraPress oral films",
      "ZAR AirPouch 多国推出不足 1 mm 压制口含膜",
    ),
    description: text(
      "ZAR launched leaf-shaped oral nicotine sheets compressed below 1 mm thickness via DuraPress technology, offering a non-pouch alternative targeting faster oral contact.",
      "ZAR 推出基于 DuraPress 压制工艺的叶形超薄口含膜片（厚度不足 1 mm），探索非袋装贴合形态。",
    ),
    source:
      "https://www.2firsts.com/news/new-nicotine-airpouch-zar-launches-in-multiple-countries-recently",
    publisher: "2FIRSTS / ZAR",
  },
  {
    id: "noat-oat-matrix",
    date: "2025",
    dateLabel: text("2025", "2025 年"),
    type: text("PLANT SUBSTRATE", "植物纤维基质"),
    title: text(
      "NOAT moves to microplastic-free oat fiber and paper boxes",
      "NOAT 采用零微塑料燕麦纤维基质与全纸包装",
    ),
    description: text(
      "Swedish brand NOAT pairs organic oat fiber with a neutral pH target to reduce gum irritation, packed in slim recyclable paperboard boxes rather than conventional plastic cans.",
      "瑞典品牌 NOAT 使用有机燕麦纤维与中性 pH 配方路线以降低口腔刺激，并改用纤薄可回收纸盒替代传统塑料圆罐。",
    ),
    source: "https://shop.noat.com/en-row",
    publisher: "NOAT",
  },
  {
    id: "nic-nac-non-pouch-lozenge",
    date: "2025",
    dateLabel: text("2025", "2025 年"),
    type: text("LOZENGE", "无袋含片"),
    title: text(
      "Nic Nac Naturals scales xylitol synthetic-nicotine lozenges",
      "Nic Nac Naturals 拓展合成游离态木糖醇含片",
    ),
    description: text(
      "Formulated without pouches or tobacco leaf, Nic Nac combines synthetic S-enantiomer free-base nicotine with xylitol, gum arabic, and food-grade essential oils in 3 mg and 6 mg tins.",
      "采用无袋无烟叶方案，将合成 S-构型游离态尼古丁与木糖醇、阿拉伯胶及食品级精油结合，提供 3 mg 与 6 mg 铁盒规格。",
    ),
    source: "https://www.nicnac.com/",
    publisher: "Nic Nac Naturals",
  },
  {
    id: "velo-plus-synthetic-wet",
    date: "2024-12",
    dateLabel: text("December 2024", "2024 年 12 月"),
    type: text("FORMULATION", "配方演进"),
    title: text(
      "VELO Plus shifts U.S. line to higher-moisture synthetic pouches",
      "VELO Plus 将美国产品线拓展至高湿合成尼古丁袋",
    ),
    description: text(
      "Reynolds American introduced VELO Plus in the U.S. using synthetic nicotine, higher moisture content, a larger durable pouch, and a hinged disposal lid.",
      "Reynolds American 在美国推出 VELO Plus 系列，采用合成尼古丁、更高含水量配方、加宽袋体与翻盖废袋仓。",
    ),
    source: "https://www.velo.com/us/en",
    publisher: "VELO / Reynolds American",
  },
];

