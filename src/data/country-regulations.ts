import type { Locale } from "@/lib/i18n";

type Text = Record<Locale, string>;

export type RegulationStatus =
  | "regulated-legal"
  | "monopoly-restricted"
  | "restricted-pathway"
  | "banned";

export type RegulationSource = {
  label: string;
  url: string;
};

export type CountryRegulationProfile = {
  countrySlug: string;
  status: RegulationStatus;
  statusLabel: Text;
  authority: Text;
  framework: Text;
  keyRules: Text;
  summary: Text;
  sources: RegulationSource[];
};

export type RegulatoryUpdate = {
  id: string;
  countrySlug: string;
  countryLabel: Text;
  date: string;
  dateLabel: Text;
  title: Text;
  description: Text;
  source: string;
  publisher: string;
};

const t = (en: string, zh: string): Text => ({ en, zh });

export const REGULATION_STATUS_META: Record<RegulationStatus, Text> = {
  "regulated-legal": t("Regulated", "受规管合法"),
  "monopoly-restricted": t("State monopoly", "专卖管制"),
  "restricted-pathway": t("Restricted", "受限 / 特定路径"),
  banned: t("Prohibited", "禁止销售"),
};

export const euExciseNote: {
  title: Text;
  date: string;
  summary: Text;
  source: RegulationSource;
} = {
  title: t("EU Tobacco Taxation Directive Revision", "欧盟《烟草税指令》修订共识"),
  date: "2026-12-11",
  summary: t(
    "EU finance ministers agreed to bring nicotine pouches into the common EU excise and monitoring framework while leaving tax rates to member states; national transposition is targeted by June 2028. Traditional tobacco snus remains banned across the EU except in Sweden.",
    "欧盟财长理事会达成共识，将尼古丁袋纳入欧盟统一消费税与流向监测体系，具体税率暂由各成员国自行确定，目标于 2028 年 6 月前完成国内法转化。传统含烟草 snus 在除瑞典外的欧盟成员国维持禁售。",
  ),
  source: {
    label: "Council of the EU",
    url: "https://www.consilium.europa.eu/en/press/press-releases/2026/12/11/taxation-council-agrees-new-rules-for-tobacco-and-nicotine-products/",
  },
};

export const countryRegulations: CountryRegulationProfile[] = [
  {
    countrySlug: "sweden",
    status: "regulated-legal",
    statusLabel: t("Regulated legal", "受规管合法"),
    authority: t(
      "Folkhälsomyndigheten (Public Health Agency)",
      "瑞典公共卫生局（Folkhälsomyndigheten）",
    ),
    framework: t(
      "Act (2022:1257) on Tobacco-Free Nicotine Products; EU snus exemption",
      "《无烟草尼古丁产品法》(SFS 2022:1257)；欧盟 snus 永久豁免",
    ),
    keyRules: t(
      "18+ · Notification · Health warnings · Marketing moderation",
      "年满 18 岁 · 强制通报 · 健康警示 · 营销克制",
    ),
    summary: t(
      "Sweden holds a permanent EU exemption permitting traditional moist tobacco snus alongside tobacco-free nicotine pouches. Under SFS 2022:1257, manufacturers and importers must notify products to Folkhälsomyndigheten before sale, carry nicotine health warnings, avoid food/cosmetic-like packaging, and enforce 18+ age verification with retail self-monitoring.",
      "瑞典享有欧盟永久豁免，允许传统含烟草 snus 与无烟草尼古丁袋合法上市。依据 SFS 2022:1257，无烟草尼古丁产品上市前须向公共卫生局完成通报，标注成分与尼古丁警示语，不得采用类似食品或化妆品的外观，零售端须严格执行 18 岁以上年龄核验与自查备案。",
    ),
    sources: [
      {
        label: "Folkhälsomyndigheten",
        url: "https://www.folkhalsomyndigheten.se/the-public-health-agency-of-sweden/living-conditions-and-lifestyle/andtg/legal-requirements/tobacco-free-nicotine-products/",
      },
      {
        label: "SFS 2022:1257",
        url: "https://svenskforfattningssamling.se/doc/20221257.html",
      },
    ],
  },
  {
    countrySlug: "united-states",
    status: "regulated-legal",
    statusLabel: t("PMTA / MRTP gated", "上市许可制（PMTA / MRTP）"),
    authority: t("U.S. FDA (Center for Tobacco Products)", "美国 FDA 烟草产品中心（CTP）"),
    framework: t(
      "FD&C Act / Tobacco Control Act; 2022 non-tobacco nicotine law",
      "《联邦食品、药品和化妆品法》；2022 年非烟草尼古丁修法",
    ),
    keyRules: t(
      "SKU-level PMTA · Separate MRTP · Form 3741 listing",
      "逐 SKU 审查 PMTA · 减害宣称需独立 MRTP · 3741 表登记",
    ),
    summary: t(
      "Since April 14, 2022, FDA authority covers nicotine from any source, including synthetic nicotine. Commercial authorization follows exact SKU-level PMTA review (currently covering named General snus, ZYN, on!, ZYN ULTRA, and Velo Mini 4 mg orders). Modified-risk claims require separate MRTP orders. Establishment registration and listing use Form 3741, with an enforcement grace window through June 30, 2027.",
      "自 2022 年 4 月 14 日起，FDA 监管权限覆盖含任何来源（含合成）尼古丁的烟草制品。商业上市须通过逐 SKU 的 PMTA 审查（已覆盖列名 General snus、ZYN、on!、ZYN ULTRA 及 Velo Mini 4 mg 产品）。改良风险宣传须另获 MRTP 许可。年度机构登记与产品列报统一使用新版 3741 表格，强制执法宽限至 2027 年 6 月 30 日。",
    ),
    sources: [
      {
        label: "FDA Non-Tobacco Nicotine",
        url: "https://www.fda.gov/tobacco-products/ctp-newsroom/requirements-products-made-non-tobacco-nicotine-take-effect-april-14",
      },
      {
        label: "FDA Velo PMTA (2026)",
        url: "https://www.fda.gov/tobacco-products/ctp-newsroom/fda-authorizes-marketing-24-velo-nicotine-pouches",
      },
    ],
  },
  {
    countrySlug: "united-kingdom",
    status: "regulated-legal",
    statusLabel: t("Regulated legal", "受规管合法"),
    authority: t("DHSC / MHRA (medicinal NRT)", "英国卫生与社会保障部 / MHRA（药用 NRT）"),
    framework: t(
      "Tobacco and Vapes Act; MHRA licensing for medicinal NRT",
      "《烟草与电子烟法案》；药用 NRT 适用 MHRA 药品许可",
    ),
    keyRules: t(
      "18+ ban (Oct 2026) · No free samples · No vending",
      "2026 年 10 月起未满 18 岁禁售 · 禁派样与自动售货",
    ),
    summary: t(
      "Non-medicinal oral nicotine products (pouches, strips, and pearls) may be sold to adults. On October 29, 2026, statutory rules under the Tobacco and Vapes Act took effect banning sales to under-18s, free samples, promotional giveaways, and vending-machine sales. Licensed medicinal NRT products (gum, lozenges, microtabs) are regulated separately by MHRA.",
      "非药用口含尼古丁产品（尼古丁袋、贴片与口溶珠）可面向成年人销售。2026 年 10 月 29 日，《烟草与电子烟法案》配套禁令正式生效，禁止向 18 岁以下人员销售并禁止免费派样、促销赠品及自动售货机销售。持牌戒烟药用 NRT（口香糖、含片、舌下微片）则独立受 MHRA 监管。",
    ),
    sources: [
      {
        label: "GOV.UK / DHSC",
        url: "https://www.gov.uk/government/news/under-18-sales-ban-extended-to-nicotine-products-and-all-vapes",
      },
    ],
  },
  {
    countrySlug: "denmark",
    status: "regulated-legal",
    statusLabel: t("Strictly capped", "严格限量受规管"),
    authority: t(
      "Erhvervsstyrelsen / Sikkerhedsstyrelsen",
      "丹麦商业局 / 安全技术局",
    ),
    framework: t(
      "Danish tobacco surrogates rules (nikotinposer)",
      "丹麦烟草替代品法规（nikotinposer）",
    ),
    keyRules: t(
      "Max 9 mg/pouch · Tobacco/mint only · Plain pack · 18+",
      "上限 9 mg/袋 · 仅限烟草/薄荷味 · 素面包装 · 18+",
    ),
    summary: t(
      "Denmark caps nicotine pouches at 9.0 mg per pouch, restricts characterizing flavors strictly to tobacco or menthol/mint, requires standardized neutral packaging with Danish health warnings, mandates product notification via Virk (Erhvervsstyrelsen), and enforces 18+ age verification including online sales. Excise duty and 25% VAT apply.",
      "丹麦规定单袋尼古丁含量上限为 9.0 mg，禁止烟草与薄荷/薄荷醇以外的显著风味，强制实施素面标准化包装与丹麦语健康警示，要求企业通过 Virk 向丹麦商业局申报，并对线上线下严格执行 18 岁以上年龄核验，同时征收消费税与 25% 增值税。",
    ),
    sources: [
      {
        label: "Erhvervsstyrelsen",
        url: "https://erhvervsstyrelsen.dk/vejledning-indberetning-og-krav-til-tobakssurrogater",
      },
      {
        label: "Sikkerhedsstyrelsen",
        url: "https://sik.dk/erhverv/produkter/tobaksvarer/vejledninger/det-forbudt-markedsfoere-visse-typer-tobaksvarer",
      },
    ],
  },
  {
    countrySlug: "poland",
    status: "regulated-legal",
    statusLabel: t("Regulated & taxed", "受规管并征税"),
    authority: t(
      "Ministry of Finance / Health authorities",
      "波兰财政部 / 卫生监管部门",
    ),
    framework: t(
      "Act on Protection of Health against Tobacco; Excise Duty Act",
      "《烟草危害健康保护法》；《消费税法》",
    ),
    keyRules: t(
      "Max 20 mg/g · Excise PLN 150→200/kg · Tax stamps · 18+",
      "上限 20 mg/g · 消费税 150→200 兹罗提/kg · 税标 · 18+",
    ),
    summary: t(
      "Poland imposes a 20 mg/g maximum nicotine concentration cap, prohibits sales to under-18s, restricts additives such as caffeine and vitamins, requires Polish health warnings, and bans distance/vending sales. Under the Excise Duty Act, nicotine pouches became taxable on August 1, 2025 (PLN 150/kg, rising to PLN 200/kg in 2026) and carry mandatory excise tax stamps.",
      "波兰对尼古丁袋设定 20 mg/g 浓度上限，禁止向未满 18 岁人员销售，禁止添加咖啡因与维生素等成分，要求标注波兰语健康警示并限制远程与自动售货渠道。自 2025 年 8 月 1 日起，尼古丁袋正式纳入消费税征管（初期 150 PLN/kg，2026 年升至 200 PLN/kg）并须加贴税标。",
    ),
    sources: [
      {
        label: "podatki.gov.pl",
        url: "https://www.podatki.gov.pl/akcyza/komunikaty-w-zakresie-podatku-akcyzowego",
      },
    ],
  },
  {
    countrySlug: "saudi-arabia",
    status: "regulated-legal",
    statusLabel: t("Regulated legal", "受规管合法"),
    authority: t(
      "Kingdom commercial, tax & health authorities (SFDA scope separate)",
      "沙特商业、税务与卫生部门（SFDA 专项标准另行区分）",
    ),
    framework: t(
      "Adult oral nicotine rules & Vision 2030 framework",
      "成人无烟替代品规范与「2030 愿景」相关框架",
    ),
    keyRules: t(
      "18+ · Local manufacture (DZRT) · Health warnings · Excise",
      "18 岁以上 · 支持本土制造（DZRT） · 健康警示 · 消费税",
    ),
    summary: t(
      "Tobacco-free nicotine pouches are legally sold to adults (18+) in Saudi Arabia with mandatory nicotine warnings and excise taxation. Domestic manufacturer Badael Company (established by the Public Investment Fund) produces DZRT locally. Specific SFDA technical standard numbers for ENDS/HTP are not extrapolated to pouches until explicitly published.",
      "无烟草尼古丁袋在沙特阿拉伯可合法面向 18 岁以上成年人销售，须标注尼古丁成瘾警示并缴纳消费税；沙特公共投资基金旗下 Badael 公司在当地生产 DZRT 品牌。SFDA 针对电子烟与加热不燃烧的技术标准不直接外推至尼古丁袋，待专项文件核实。",
    ),
    sources: [
      { label: "Badael Company", url: "https://badaelcompany.com/en" },
      { label: "DZRT Official", url: "https://www.dzrt.com/en/home" },
    ],
  },
  {
    countrySlug: "china",
    status: "monopoly-restricted",
    statusLabel: t("State monopoly", "烟草专卖管制"),
    authority: t(
      "State Tobacco Monopoly Administration (STMA)",
      "国家烟草专卖局（STMA）",
    ),
    framework: t(
      "Tobacco Monopoly framework covering smokeless & pouch products",
      "无烟烟草与尼古丁袋纳入烟草专卖监管体系",
    ),
    keyRules: t(
      "No unlicensed sales · Online sales banned · Strict entry",
      "禁止无证产销 · 禁网上销售 · 严格市场准入",
    ),
    summary: t(
      "Policy tracking reports that China's State Tobacco Monopoly Administration incorporated nicotine pouches, snus, and other smokeless nicotine products under state tobacco monopoly oversight. Unlicensed domestic production, distribution, and online retail are prohibited, and commercial entry remains tightly restricted.",
      "行业政策监测显示，国家烟草专卖局已将尼古丁袋、snus 等无烟尼古丁与烟草制品纳入烟草专卖监管范畴，严禁无证生产、流通与线上销售，国内市场准入受到严格限制（原始公告细则待逐条对照核实）。",
    ),
    sources: [
      {
        label: "The Continuum of Risk (2026)",
        url: "https://www.thecontinuumofrisk.com/2026/02/china-state-tobacco-monopoly-administration-expands-oversight-to-nicotine-pouches-and-smokeless-products/",
      },
    ],
  },
  {
    countrySlug: "japan",
    status: "restricted-pathway",
    statusLabel: t("Restricted pathway", "路径受限"),
    authority: t(
      "Ministry of Finance / MHLW",
      "日本财务省 / 厚生劳动省（MHLW）",
    ),
    framework: t(
      "Tobacco Business Act (snus); Pharmaceutical framework (tobacco-free)",
      "《烟草事业法》（含烟草 snus）；《药机法》（无烟草尼古丁制剂）",
    ),
    keyRules: t(
      "Snus licensed · Tobacco-free pouches lack consumer approval",
      "含烟草 snus 须登记批发许可 · 无烟草袋按医药路径受阻",
    ),
    summary: t(
      "Tobacco-containing snus may be sold under the Tobacco Business Act by registered wholesalers with Ministry of Finance price approvals. Tobacco-free nicotine pouches lack tobacco leaf and therefore fall outside the Tobacco Business Act, encountering pharmaceutical regulation barriers that prevent standard commercial retail availability.",
      "含烟草叶的 snus 在财务省核准零售价及指定批发商登记下可合规销售；无烟草尼古丁袋因不含烟草叶，不直接落入《烟草事业法》，在药事管制下面临未获准作为普通消费品上市的壁垒。",
    ),
    sources: [
      {
        label: "GSTHR Japan Profile",
        url: "https://gsthr.org/countries/profile/jpn/",
      },
    ],
  },
  {
    countrySlug: "south-korea",
    status: "restricted-pathway",
    statusLabel: t("Restricted / evolving", "受限 / 法规演进中"),
    authority: t(
      "Ministry of Economy & Finance / Ministry of Health & Welfare",
      "韩国企划财政部 / 保健福祉部",
    ),
    framework: t(
      "Tobacco Business Act & Pharmaceutical Affairs Act",
      "《烟草事业法》及《药事法》",
    ),
    keyRules: t(
      "Limited domestic market · Online & remote promo restricted",
      "国内上市渠道受限 · 线上销售与远程推广受限制",
    ),
    summary: t(
      "Oral nicotine products face strict classification boundaries in South Korea between tobacco-derived definitions, synthetic nicotine legislative updates, and licensed medicinal NRT (e.g., historical oral gum/film records). Verify specific product authorization status before assuming commercial availability.",
      "韩国对口含尼古丁制品在烟草定义、合成尼古丁修法以及持牌药用 NRT（如历史口用口香糖／口含膜记录）之间存在严格界定，实际准入状态及线上推广限制需逐款核对最新法定文本。",
    ),
    sources: [
      {
        label: "GSTHR South Korea Pouches",
        url: "https://gsthr.org/countries/profile/kor/pouches/",
      },
    ],
  },
  {
    countrySlug: "india",
    status: "banned",
    statusLabel: t("Unapproved / banned", "未获批 / 禁售"),
    authority: t(
      "MoHFW / CDSCO / State Drug & Food Authorities",
      "印度卫生与家庭福利部（MoHFW）/ CDSCO / 各邦执法部门",
    ),
    framework: t(
      "Drugs and Cosmetics Act; central enforcement directives",
      "《药品与化妆品法》；中央与各邦查处指令",
    ),
    keyRules: t(
      "No commercial NRT approval · Import, storage & online sale restricted",
      "无消费型上市许可 · 查处未获批进口、囤积与线上销售",
    ),
    summary: t(
      "Tobacco-free oral nicotine pouches are not licensed as approved NRT products in India. Health authorities treat unauthorized pouches as unapproved nicotine preparations under enforcement guidance, while traditional smokeless mixtures (e.g., gutkha/pan masala variants) are governed separately under national and state bans.",
      "无烟草口含尼古丁袋在印度未获药用 NRT 许可，卫生与药监部门严查未授权进口、仓储与电商销售；历史采样涉及的传统无烟烟草混合物（如 gutkha、pan masala 等）则受联邦与各邦食品／烟草法规另行约束。",
    ),
    sources: [
      {
        label: "MoHFW NTCP",
        url: "https://ntcp.mohfw.gov.in/home/track_nicotine",
      },
      {
        label: "GSTHR India Profile",
        url: "https://gsthr.org/countries/profile/ind/",
      },
    ],
  },
  {
    countrySlug: "russia",
    status: "banned",
    statusLabel: t("Banned", "禁止销售"),
    authority: t(
      "Ministry of Health / Rospotrebnadzor",
      "俄罗斯卫生部 / 联邦消费者权益保护局",
    ),
    framework: t("Federal Law No. 15-FZ amendments", "联邦法第 15-FZ 号修正案"),
    keyRules: t(
      "Wholesale & retail ban on oral nicotine mixtures & snus",
      "禁止非烟草口含尼古丁混合物及 snus 批发零售",
    ),
    summary: t(
      "Russia prohibits the wholesale and retail sale of non-tobacco oral nicotine-containing sucking/chewing mixtures and traditional snus under Federal Law No. 15-FZ. Catalog records for Russian brands (e.g., Corvus, Snussbor) are retained strictly as historical documentation.",
      "俄罗斯依据联邦法第 15-FZ 号修正案，禁止非烟草口含尼古丁混合物及传统 snus 的批发与零售。库内俄罗斯品牌记录（如 Corvus、Snussbor）仅作历史档案保留。",
    ),
    sources: [
      {
        label: "GSTHR Russia Pouches",
        url: "https://gsthr.org/countries/profile/rus/pouches/",
      },
    ],
  },
];

// Regulatory & enforcement announcements migrated cleanly out of /news so /news focuses strictly on product direction.
export const regulatoryUpdates: RegulatoryUpdate[] = [
  {
    id: "eu-excise-2026",
    countrySlug: "eu",
    countryLabel: t("European Union", "欧盟"),
    date: "2026-12-11",
    dateLabel: t("11 December 2026", "2026 年 12 月 11 日"),
    title: t(
      "EU Council brings nicotine pouches into excise monitoring",
      "欧盟理事会将尼古丁袋纳入消费税监测框架",
    ),
    description: t(
      "EU finance ministers agreed on revised tobacco taxation rules covering nicotine pouches within the common excise control system, with member states retaining tax rate discretion and transposition targeted by June 2028.",
      "欧盟财长达成修订协议，将尼古丁袋纳入欧盟统一消费税与流向监测体系，各成员国保留本国税率设定权限，预计 2028 年 6 月前完成国内法转化。",
    ),
    source:
      "https://www.consilium.europa.eu/en/press/press-releases/2026/12/11/taxation-council-agrees-new-rules-for-tobacco-and-nicotine-products/",
    publisher: "Council of the EU",
  },
  {
    id: "fda-registration-compliance",
    countrySlug: "united-states",
    countryLabel: t("United States", "美国"),
    date: "2026-12-04",
    dateLabel: t("4 December 2026", "2026 年 12 月 4 日"),
    title: t(
      "FDA sets June 2027 enforcement window for Form 3741 filings",
      "FDA 公布新版登记与列报表格执法宽限期至 2027 年 6 月",
    ),
    description: t(
      "Following the September Form 3741 overhaul, FDA announced it does not intend to enforce annual establishment registration and product listing deadlines until June 30, 2027, while encouraging filing by December 31, 2026.",
      "继 9 月启用新版 3741 表格后，FDA 公告在 2027 年 6 月 30 日前暂不强制执行年度机构登记与产品列报截止要求，同时仍建议企业尽量于 2026 年底前完成申报。",
    ),
    source:
      "https://www.fda.gov/tobacco-products/ctp-newsroom/fda-issues-compliance-policy-december-establishment-registration-and-tobacco-product-listing",
    publisher: "FDA",
  },
  {
    id: "velo-pmta-24",
    countrySlug: "united-states",
    countryLabel: t("United States", "美国"),
    date: "2026-10-30",
    dateLabel: t("30 October 2026", "2026 年 10 月 30 日"),
    title: t(
      "FDA authorizes 24 Velo 4 mg nicotine pouch products",
      "FDA 授权 24 款 Velo 4 毫克尼古丁袋上市",
    ),
    description: t(
      "PMTA orders cover four flavors across three child-resistant packages under Modoral Brands' Velo Mini Pouch and Velo Mini Pouch 2 lines (all 4 mg), bringing total FDA-authorized nicotine pouches to 67.",
      "PMTA 许可覆盖 Modoral Brands 旗下 Velo Mini Pouch 与 Velo Mini Pouch 2 系列共 24 款 4 毫克产品（四种口味、三种儿童安全包装），仅限列名规格，不含减害宣传声明。",
    ),
    source:
      "https://www.fda.gov/tobacco-products/ctp-newsroom/fda-authorizes-marketing-24-velo-nicotine-pouches",
    publisher: "FDA",
  },
  {
    id: "uk-under-18-ban",
    countrySlug: "united-kingdom",
    countryLabel: t("United Kingdom", "英国"),
    date: "2026-10-29",
    dateLabel: t("29 October 2026", "2026 年 10 月 29 日"),
    title: t(
      "UK enforces under-18 sales and free sample ban on pouches",
      "英国正式施行尼古丁袋未成年人禁售及赠品禁令",
    ),
    description: t(
      "New Tobacco and Vapes Act rules took effect across the UK, prohibiting sales of nicotine pouches, strips, and pearls to under-18s as well as free samples, promotional giveaways, and vending-machine sales.",
      "英国《烟草与电子烟法案》新规正式生效，严禁向 18 岁以下人员销售尼古丁袋、贴片及珠粒，并同步禁止免费派样、促销赠品及自动售货机销售。",
    ),
    source:
      "https://www.gov.uk/government/news/under-18-sales-ban-extended-to-nicotine-products-and-all-vapes",
    publisher: "GOV.UK / DHSC",
  },
  {
    id: "gao-review",
    countrySlug: "united-states",
    countryLabel: t("United States", "美国"),
    date: "2026-10-01",
    dateLabel: t("1 October 2026", "2026 年 10 月 1 日"),
    title: t(
      "GAO publishes tobacco review timeliness findings",
      "GAO 公开烟草产品审查时效报告",
    ),
    description: t(
      "Publicly released October 1 after publication on September 30, the report recommends better monitoring of FDA scientific review timelines and discusses the nicotine pouch pilot. It does not authorize products.",
      "报告于 9 月 30 日发布、10 月 1 日公开，建议 FDA 改善科学审查时效监测，并讨论尼古丁袋审查试点。该报告不构成任何产品上市许可。",
    ),
    source: "https://www.gao.gov/products/gao-26-108195",
    publisher: "U.S. GAO",
  },
  {
    id: "fda-registration",
    countrySlug: "united-states",
    countryLabel: t("United States", "美国"),
    date: "2026-09-29",
    dateLabel: t("29 September 2026", "2026 年 9 月 29 日"),
    title: t(
      "FDA unifies registration and product listing forms",
      "FDA 统一机构登记与产品列报表格",
    ),
    description: t(
      "FDA announced the redesigned Form 3741, launched September 28, covering smokeless tobacco and oral nicotine products including pouches. Registration and listing do not replace marketing authorization.",
      "FDA 公告说明，9 月 28 日启用的新版 3741 表格统一覆盖无烟烟草和尼古丁袋等口腔尼古丁产品。机构登记及产品列报不等于获得上市许可。",
    ),
    source:
      "https://www.fda.gov/tobacco-products/ctp-newsroom/fda-updates-tobacco-product-establishment-registration-and-product-listing-form-increase-efficiency",
    publisher: "FDA",
  },
  {
    id: "zyn-ultra",
    countrySlug: "united-states",
    countryLabel: t("United States", "美国"),
    date: "2026-08-21",
    dateLabel: t("21 August 2026", "2026 年 8 月 21 日"),
    title: t(
      "FDA authorizes 11 new ZYN ULTRA pouch products",
      "FDA 授权 11 款 ZYN ULTRA 尼古丁袋上市",
    ),
    description: t(
      "The PMTA orders cover ten 9 mg specifications and Smooth 11 mg from Swedish Match USA. Each authorization applies to the listed product.",
      "PMTA 许可覆盖 Swedish Match USA 的十款 9 毫克规格及 Smooth 11 毫克；授权范围以公告列出的具体产品为准。",
    ),
    source:
      "https://www.fda.gov/tobacco-products/ctp-newsroom/fda-authorizes-11-new-nicotine-pouches",
    publisher: "FDA",
  },
  {
    id: "on-new-flavors",
    countrySlug: "united-states",
    countryLabel: t("United States", "美国"),
    date: "2026-08-04",
    dateLabel: t("4 August 2026", "2026 年 8 月 4 日"),
    title: t(
      "FDA authorizes four new on! nicotine pouches",
      "FDA 授权四款 on! 尼古丁袋上市",
    ),
    description: t(
      "The authorized products are Rich Berry 2 mg, Cappuccino 2 mg and 4 mg, and Autumn Spice 2 mg, made by Helix Innovations.",
      "获授权产品为 Helix Innovations 制造的 Rich Berry 2 毫克、Cappuccino 2 毫克和 4 毫克，以及 Autumn Spice 2 毫克。",
    ),
    source:
      "https://www.fda.gov/tobacco-products/ctp-newsroom/pilot-program-update-fda-authorizes-4-new-nicotine-pouches",
    publisher: "FDA",
  },
  {
    id: "zyn-mrtp",
    countrySlug: "united-states",
    countryLabel: t("United States", "美国"),
    date: "2026-06-30",
    dateLabel: t("30 June 2026", "2026 年 6 月 30 日"),
    title: t(
      "FDA grants modified-risk orders for 20 ZYN pouches",
      "FDA 向 20 款 ZYN 尼古丁袋授予改良风险许可",
    ),
    description: t(
      "The orders cover ten named varieties in 3 mg and 6 mg and permit only specified claims. They are separate from PMTA marketing orders.",
      "许可涉及十种指定口味各自的 3 毫克和 6 毫克产品，仅允许指定宣传声明；它与 PMTA 上市许可属于不同监管决定。",
    ),
    source:
      "https://www.fda.gov/tobacco-products/ctp-newsroom/fda-authorizes-20-zyn-nicotine-pouches-be-marketed-specific-modified-risk-claim",
    publisher: "FDA",
  },
];

export function getCountryRegulation(slug: string): CountryRegulationProfile | undefined {
  return countryRegulations.find((item) => item.countrySlug === slug);
}

export function getCountryRegulatoryUpdates(slug: string): RegulatoryUpdate[] {
  const isEuMember = ["sweden", "denmark", "poland"].includes(slug);
  return regulatoryUpdates.filter(
    (item) => item.countrySlug === slug || (isEuMember && item.countrySlug === "eu"),
  );
}
