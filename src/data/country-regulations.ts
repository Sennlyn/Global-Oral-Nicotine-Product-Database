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
      "STMA (Mainland) · TACO / DoH (Hong Kong SAR) · Health Dept. (Taiwan region)",
      "国家烟草专卖局（大陆）· 卫生署控烟酒办（中国香港）· 卫生主管部门（中国台湾地区）",
    ),
    framework: t(
      "STMA Announcement No. 1 (2026); HK Cap. 371 / Cap. 138; Taiwan region Tobacco Hazards Prevention Act",
      "2026 年第 1 号公告（大陆）；香港《吸烟（公众卫生）条例》及《药剂业及毒药条例》；台湾地区《烟害防制法》",
    ),
    keyRules: t(
      "Mainland: monopoly, no unlicensed/online sale · HK: ASP/Part 1 ban · Taiwan region: unapproved/import ban",
      "大陆：纳入专卖，禁无证产销与网售 · 中国香港：严管毒药/公众场所禁管有 · 中国台湾地区：未获批禁售",
    ),
    summary: t(
      "Mainland China: STMA Announcement No. 1 (Jan 2026) explicitly brought nicotine pouches, strips, and patches under state tobacco monopoly oversight; unlicensed production, distribution, and online retail are prohibited. Hong Kong SAR: alternative smoking products and unauthorized nicotine items fall under Part 1 Poisons and Cap. 371 restrictions (public possession/use ban effective April 30, 2026). Taiwan region: unapproved oral nicotine products face zero-tolerance import and sales prohibitions under the Tobacco Hazards Prevention Act.",
      "中国大陆：国家烟草专卖局 2026 年 1 月发布第 1 号公告，将尼古丁袋、贴片等明确纳入烟草专卖监管，严禁无证产销及线上销售。中国香港特别行政区：依《药剂业及毒药条例》（第 1 部毒药）及《吸烟（公众卫生）条例》严管（2026 年 4 月 30 日起禁止在公众场所管有/使用另类吸烟产品）。中国台湾地区：依《烟害防制法》未获批产品禁止制造、进口与销售并强化边境执法。",
    ),
    sources: [
      {
        label: "The Continuum of Risk (STMA 2026)",
        url: "https://www.thecontinuumofrisk.com/2026/02/china-state-tobacco-monopoly-administration-expands-oversight-to-nicotine-pouches-and-smokeless-products/",
      },
      {
        label: "Hong Kong Gov (Cap. 371)",
        url: "https://www.info.gov.hk/gia/general/202509/11/P2025091100516.htm",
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

/** Map-level policy classification used for choropleth coloring (green / yellow / red / neutral). */
export type MapPolicyLevel = "allowed" | "restricted" | "banned";

export interface MapPolicyEntry {
  iso3: string;
  level: MapPolicyLevel;
  nameZh: string;
  nameEn: string;
  noteZh: string;
  noteEn: string;
  countrySlug?: string;
}

/** Canonical territory aliases aligning with the One-China principle and avoiding treating disputed entities as sovereign states. */
export const MAP_TERRITORY_ALIAS: Record<string, string> = {
  TWN: "CHN",
  KOS: "SRB",
  CYN: "CYP",
  SOL: "SOM",
};

export const MAP_POLICY_META: Record<MapPolicyLevel, { zh: string; en: string; color: string }> = {
  allowed: { zh: "允许售卖（受规管）", en: "Permitted / regulated", color: "#2f855a" },
  restricted: { zh: "受管控 / 路径受限", en: "Restricted / controlled", color: "#d69e2e" },
  banned: { zh: "明令禁止销售", en: "Prohibited", color: "#c53030" },
};

/**
 * Documented global oral NGP / nicotine pouch policy map entries.
 * Unknown jurisdictions intentionally remain omitted (neutral gray) rather than inferred.
 */
export const GLOBAL_MAP_POLICIES: MapPolicyEntry[] = [
  // ALLOWED / REGULATED LEGAL (GREEN)
  { iso3: "SWE", level: "allowed", countrySlug: "sweden", nameZh: "瑞典", nameEn: "Sweden", noteZh: "无烟草尼古丁袋合法受规管（SFS 2022:1257），享有欧盟 snus 豁免。", noteEn: "Legal and regulated under SFS 2022:1257; EU snus exemption." },
  { iso3: "GBR", level: "allowed", countrySlug: "united-kingdom", nameZh: "英国", nameEn: "United Kingdom", noteZh: "面向成年人合法销售；2026 年 10 月起严禁向未满 18 岁销售及免费派样。", noteEn: "Adult sale permitted; under-18 & free-sample ban effective Oct 2026." },
  { iso3: "USA", level: "allowed", countrySlug: "united-states", nameZh: "美国", nameEn: "United States", noteZh: "PMTA / MRTP 逐 SKU 许可制，列名 ZYN、on!、Velo Mini 等获准上市。", noteEn: "SKU-level FDA PMTA/MRTP authorization pathway." },
  { iso3: "DNK", level: "allowed", countrySlug: "denmark", nameZh: "丹麦", nameEn: "Denmark", noteZh: "合法受规管；上限 9 mg/袋，仅限烟草/薄荷味，强制素面包装。", noteEn: "Legal with 9 mg/pouch cap, tobacco/mint only, plain packaging." },
  { iso3: "POL", level: "allowed", countrySlug: "poland", nameZh: "波兰", nameEn: "Poland", noteZh: "合法受规管并征消费税（上限 20 mg/g，需贴税标）。", noteEn: "Legal and excised (20 mg/g cap, tax stamps required)." },
  { iso3: "SAU", level: "allowed", countrySlug: "saudi-arabia", nameZh: "沙特阿拉伯", nameEn: "Saudi Arabia", noteZh: "18+ 成人合法销售并征消费税；本土生产 DZRT。", noteEn: "Legal for adults (18+) with excise tax; local DZRT production." },
  { iso3: "ARE", level: "allowed", nameZh: "阿联酋", nameEn: "United Arab Emirates", noteZh: "符合国家标准（UAE.S 5061:2025）完成注册认证后可合法进口销售。", noteEn: "Legal when registered/certified under UAE.S 5061:2025." },
  { iso3: "CHE", level: "allowed", nameZh: "瑞士", nameEn: "Switzerland", noteZh: "不受欧盟禁令约束，作为非烟草口含制品合法向成人销售。", noteEn: "Permitted as adult non-tobacco oral consumer products." },
  { iso3: "CZE", level: "allowed", nameZh: "捷克", nameEn: "Czechia", noteZh: "合法受规管并征收消费税，18+ 年龄限制。", noteEn: "Regulated legal framework with excise tax and 18+ limit." },
  { iso3: "SVK", level: "allowed", nameZh: "斯洛伐克", nameEn: "Slovakia", noteZh: "按无烟草尼古丁替代品国家法案受规管销售（18+）。", noteEn: "Regulated under national tobacco-free nicotine act (18+)." },
  { iso3: "ROU", level: "allowed", nameZh: "罗马尼亚", nameEn: "Romania", noteZh: "面向成年人受规管销售。", noteEn: "Adult sale permitted under regulated national rules." },
  { iso3: "HUN", level: "allowed", nameZh: "匈牙利", nameEn: "Hungary", noteZh: "允许合规实体零售与欧盟合规渠道销售。", noteEn: "Permitted with restrictions via retail and compliant EU channels." },
  { iso3: "HRV", level: "allowed", nameZh: "克罗地亚", nameEn: "Croatia", noteZh: "允许面向成年人受规管销售。", noteEn: "Adult retail permitted under Ministry of Health oversight." },
  { iso3: "EST", level: "allowed", nameZh: "爱沙尼亚", nameEn: "Estonia", noteZh: "18+ 成人合法销售。", noteEn: "Legal for adults (18+)." },
  { iso3: "LTU", level: "allowed", nameZh: "立陶宛", nameEn: "Lithuania", noteZh: "受一般消费品安全框架规管，面向成人销售。", noteEn: "Permitted under general consumer safety framework." },
  { iso3: "BGR", level: "allowed", nameZh: "保加利亚", nameEn: "Bulgaria", noteZh: "按国家卫生指导规范受规管销售。", noteEn: "Regulated adult sale." },
  { iso3: "IRL", level: "allowed", nameZh: "爱尔兰", nameEn: "Ireland", noteZh: "目前作为一般消费品允许成人销售（专项立法跟进中）。", noteEn: "Sold under general consumer rules pending dedicated law." },
  { iso3: "GRC", level: "allowed", nameZh: "希腊", nameEn: "Greece", noteZh: "允许受规管成人销售，包装与营销受卫生部门监测。", noteEn: "Permitted under national marketing and packaging guidance." },
  { iso3: "PRT", level: "allowed", nameZh: "葡萄牙", nameEn: "Portugal", noteZh: "受烟草消费税框架规管销售（12 mg 以下纳入征税）。", noteEn: "Regulated and subject to excise duty framework." },
  { iso3: "ITA", level: "allowed", nameZh: "意大利", nameEn: "Italy", noteZh: "允许经授权零售网点销售并征收消费税。", noteEn: "Authorized outlet sale with excise taxation." },
  { iso3: "UKR", level: "allowed", nameZh: "乌克兰", nameEn: "Ukraine", noteZh: "面向成年人合法销售。", noteEn: "Permitted for adult commercial sale." },
  { iso3: "ZAF", level: "allowed", nameZh: "南非", nameEn: "South Africa", noteZh: "参照烟草控制法执行警示语及年龄限制，允许成人销售。", noteEn: "Permitted for adults with tobacco-like warnings/age caps." },
  { iso3: "PHL", level: "allowed", nameZh: "菲律宾", nameEn: "Philippines", noteZh: "纳入汽化尼古丁及非尼古丁产品相关法规体系规管。", noteEn: "Regulated under vaporized/non-combustible nicotine act." },
  { iso3: "PAK", level: "allowed", nameZh: "巴基斯坦", nameEn: "Pakistan", noteZh: "目前市场允许合法流通（专项法规持续完善中）。", noteEn: "Commercially available under developing oversight." },
  { iso3: "IDN", level: "allowed", nameZh: "印度尼西亚", nameEn: "Indonesia", noteZh: "目前主要市场有商业销售（专项分类尚在演进）。", noteEn: "Available commercially; dedicated rules evolving." },
  { iso3: "MEX", level: "allowed", nameZh: "墨西哥", nameEn: "Mexico", noteZh: "面向成年人可流通销售，受卫生部门持续监测。", noteEn: "Available for adults under health ministry monitoring." },
  { iso3: "ARG", level: "allowed", nameZh: "阿根廷", nameEn: "Argentina", noteZh: "允许作为成人替代品商业销售。", noteEn: "Available commercially as an adult consumer product." },
  { iso3: "COL", level: "allowed", nameZh: "哥伦比亚", nameEn: "Colombia", noteZh: "实体零售可售，遵循一般营销限制。", noteEn: "Commercially sold with general marketing limits." },
  { iso3: "ECU", level: "allowed", nameZh: "厄瓜多尔", nameEn: "Ecuador", noteZh: "商业零售渠道开放流通。", noteEn: "Open commercial retail distribution." },
  { iso3: "CRI", level: "allowed", nameZh: "哥斯达黎加", nameEn: "Costa Rica", noteZh: "在一般卫生与消费品框架下商业销售。", noteEn: "Sold under general consumer protection rules." },
  { iso3: "PAN", level: "allowed", nameZh: "巴拿马", nameEn: "Panama", noteZh: "目前有市场流通（区别于当地电子烟禁令）。", noteEn: "Available separately from local e-cigarette restrictions." },

  // RESTRICTED / CONTROLLED / MONOPOLY (YELLOW)
  {
    iso3: "CHN",
    level: "restricted",
    countrySlug: "china",
    nameZh: "中国",
    nameEn: "China",
    noteZh: "中国大陆：国家烟草专卖局 2026 年第 1 号公告纳入专卖监管，严禁无证产销及网售。中国香港：按第 1 部毒药与另类吸烟产品条例严管（2026 年 4 月起禁公众场所管有/使用）。中国台湾地区：依《烟害防制法》未获批禁售并严查进口。",
    noteEn: "Mainland China: incorporated into STMA monopoly oversight (Jan 2026); unlicensed/online sales prohibited. Hong Kong SAR: Part 1 Poisons & ASP ban (public possession ban effective Apr 2026). Taiwan region: unapproved/restricted under Tobacco Hazards Prevention Act.",
  },
  { iso3: "CAN", level: "restricted", nameZh: "加拿大", nameEn: "Canada", noteZh: "仅限经批准的戒烟 NRT 尼古丁袋（4 mg）在药房柜台后销售。", noteEn: "Restricted strictly to authorized NRT pouches behind pharmacy counters." },
  { iso3: "AUS", level: "restricted", nameZh: "澳大利亚", nameEn: "Australia", noteZh: "仅限医疗/处方路径（S4），非处方消费型禁止零售与无证进口。", noteEn: "Prescription-only therapeutic pathway; retail sale prohibited." },
  { iso3: "NZL", level: "restricted", nameZh: "新西兰", nameEn: "New Zealand", noteZh: "境内禁止一般商业零售，仅允许成人有限度个人自用进口。", noteEn: "Domestic retail prohibited; limited personal import permitted." },
  { iso3: "JPN", level: "restricted", countrySlug: "japan", nameZh: "日本", nameEn: "Japan", noteZh: "含烟草 snus 须经财务省登记核准；无烟草尼古丁袋因药事壁垒受限。", noteEn: "Tobacco snus licensed; tobacco-free pouches face pharma barriers." },
  { iso3: "KOR", level: "restricted", countrySlug: "south-korea", nameZh: "韩国", nameEn: "South Korea", noteZh: "受烟草定义与药事法双重严格界定，普通零售与网售受限。", noteEn: "Tightly bounded by tobacco and pharmaceutical laws; limited retail." },
  { iso3: "FIN", level: "restricted", nameZh: "芬兰", nameEn: "Finland", noteZh: "严格受限：上限 16.6 mg/g、口味限烟草/薄荷，须持牌零售并禁跨境网购。", noteEn: "Capped at 16.6 mg/g, tobacco/mint only, licensed retail, no cross-border online." },
  { iso3: "NOR", level: "restricted", nameZh: "挪威", nameEn: "Norway", noteZh: "传统含烟草 snus 合法；无烟草尼古丁袋未获 2021 审批许可，事实上禁售。", noteEn: "Traditional snus legal; tobacco-free pouches unapproved (de facto ban)." },
  { iso3: "ESP", level: "restricted", nameZh: "西班牙", nameEn: "Spain", noteZh: "严控新规限值（单袋上限 4 mg、拟限烟草味并禁咖啡因等添加剂）。", noteEn: "Strict cap decree limiting strength/flavors and banning stimulants." },
  { iso3: "LVA", level: "restricted", nameZh: "拉脱维亚", nameEn: "Latvia", noteZh: "极严限制：上限 4 mg/g，仅允许烟草味。", noteEn: "Strictly capped at 4 mg/g and tobacco flavor only." },
  { iso3: "SVN", level: "restricted", nameZh: "斯洛文尼亚", nameEn: "Slovenia", noteZh: "销售渠道严格受限，禁止远程/线上销售。", noteEn: "Tight channel controls; online/distance sales banned." },
  { iso3: "DEU", level: "restricted", nameZh: "德国", nameEn: "Germany", noteZh: "BfR 视为未批准「新资源食品」，境内商业零售受阻，处于监管灰区。", noteEn: "Treated as unapproved novel food; domestic retail blocked." },
  { iso3: "AUT", level: "restricted", nameZh: "奥地利", nameEn: "Austria", noteZh: "缺乏专项立法，目前处于监管灰区。", noteEn: "Regulatory grey zone without dedicated consumer statute." },
  { iso3: "MYS", level: "restricted", nameZh: "马来西亚", nameEn: "Malaysia", noteZh: "受地方毒物及烟草法规交叉管辖。", noteEn: "Overlapping poisons and tobacco-control oversight." },
  { iso3: "CHL", level: "restricted", nameZh: "智利", nameEn: "Chile", noteZh: "参照烟草及药事相邻法规严格限制营销与准入。", noteEn: "Strict marketing/entry controls under health oversight." },
  { iso3: "PER", level: "restricted", nameZh: "秘鲁", nameEn: "Peru", noteZh: "卫生部门持续评估新型无烟兴奋剂监管框架。", noteEn: "Subject to evolving health ministry oversight." },
  { iso3: "URY", level: "restricted", nameZh: "乌拉圭", nameEn: "Uruguay", noteZh: "实体零售高度受限（区别于全面禁售电子烟政策）。", noteEn: "Heavily restricted physical retail presence." },
  { iso3: "ISR", level: "restricted", nameZh: "以色列", nameEn: "Israel", noteZh: "缺乏明确消费级上市许可框架。", noteEn: "Lacks clear retail authorization framework." },

  // BANNED / PROHIBITED (RED)
  { iso3: "FRA", level: "banned", nameZh: "法国", nameEn: "France", noteZh: "政令全面禁止尼古丁袋进口、销售、转让、获取、持有与使用。", noteEn: "Comprehensive ban covering sale, import, possession, and use." },
  { iso3: "NLD", level: "banned", nameZh: "荷兰", nameEn: "Netherlands", noteZh: "全面禁止实体及线上零售尼古丁袋。", noteEn: "Physical and online retail sales banned." },
  { iso3: "BEL", level: "banned", nameZh: "比利时", nameEn: "Belgium", noteZh: "皇家法令全面禁止生产、营销、销售与分销。", noteEn: "Royal decree banning production, marketing, and sale." },
  { iso3: "RUS", level: "banned", countrySlug: "russia", nameZh: "俄罗斯", nameEn: "Russia", noteZh: "2020 年联邦法第 303-FZ 号修正案明令禁止非烟草口含尼古丁混合物与 snus 批零。", noteEn: "Banned under Federal Law No. 303-FZ (amending 15-FZ)." },
  { iso3: "SGP", level: "banned", nameZh: "新加坡", nameEn: "Singapore", noteZh: "全面零容忍禁止进口、销售、持有与使用仿烟草制品（含尼古丁袋）。", noteEn: "Total zero-tolerance ban on import, sale, possession, and use." },
  { iso3: "THA", level: "banned", nameZh: "泰国", nameEn: "Thailand", noteZh: "禁止新型口含尼古丁制品销售与进口。", noteEn: "Prohibited from commercial sale and import." },
  { iso3: "IND", level: "banned", countrySlug: "india", nameZh: "印度", nameEn: "India", noteZh: "无烟草口含尼古丁袋未获批，严查进口、囤积与网售。", noteEn: "Unapproved; enforcement restricts import, storage, and online sales." },
  { iso3: "BRA", level: "banned", nameZh: "巴西", nameEn: "Brazil", noteZh: "国家卫生监督局（Anvisa）禁止新型替代烟草与尼古丁制品销售及进口。", noteEn: "Prohibited under Anvisa rules on novel nicotine products." },
  { iso3: "TUR", level: "banned", nameZh: "土耳其", nameEn: "Turkey", noteZh: "禁止尼古丁袋商业进口与销售。", noteEn: "Commercial import and sale prohibited." },
  { iso3: "KEN", level: "banned", nameZh: "肯尼亚", nameEn: "Kenya", noteZh: "严禁尼古丁袋进口、分销与销售。", noteEn: "Import, distribution, and sale banned." },
  { iso3: "EGY", level: "banned", nameZh: "埃及", nameEn: "Egypt", noteZh: "禁止无烟叶尼古丁袋进口与商业分销。", noteEn: "Prohibits import and commercial sale of tobacco-free pouches." },
];

export const GLOBAL_MAP_POLICY_BY_ISO: Map<string, MapPolicyEntry> = new Map(
  GLOBAL_MAP_POLICIES.map((entry) => [entry.iso3, entry]),
);

export function resolveMapPolicy(rawIso3: string): MapPolicyEntry | undefined {
  const canonical = MAP_TERRITORY_ALIAS[rawIso3] ?? rawIso3;
  return GLOBAL_MAP_POLICY_BY_ISO.get(canonical);
}
