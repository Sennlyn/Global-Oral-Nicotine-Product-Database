import type { Brand, LocalizedText, Source } from "@/types/catalog";

const reviewed = "2026-10-19";
const reviewed202612 = "2026-12-22";
const source = (id: string, sourceName: string, sourceUrl: string, sourceType: Source["sourceType"], date = reviewed): Source => ({ id, sourceName, sourceUrl, sourceType, accessedAt: date, verifiedAt: date });
const evidence: Record<string, { country: string; basis: LocalizedText; sources: Source[]; verifiedAt?: string }> = {
  "chaini-khaini": {
    country: "India",
    basis: { en: "The brand's company page identifies Harsh International / MAHAK in New Delhi, India. The Indian tribunal record independently identifies its production of Chaini Khaini; no current manufacturing site is inferred for the sampled product.", zh: "品牌公司介绍将Harsh International／MAHAK列于印度新德里；印度税务裁判资料亦列明其生产Chaini Khaini。不据此推断所收录样品当前的生产地点。" },
    sources: [source("chaini-country-official", "Chaini Khaini: company profile, Harsh International in India", "https://chainikhaini.com/about.htm", "official-brand"), source("chaini-country-tribunal", "Indian Income Tax Appellate Tribunal: Harsh International / Chaini Khaini", "https://itat.gov.in/public/files/upload/47194885806825005801351REFNOHarsh_copy_new.pdf", "government")],
  },
  miraj: {
    country: "India",
    basis: { en: "Historical Miraj khaini affiliation: the Indian Journal of Community Medicine identifies Miraj Group and its khaini brand in India; the group's headquarters in Rajasthan are separately recorded by Vital Strategies.", zh: "历史Miraj khaini归属：《Indian Journal of Community Medicine》将该品牌关联至印度Miraj集团；Vital Strategies报告另列其总部位于印度拉贾斯坦邦。" },
    sources: [source("miraj-country-paper", "Indian Journal of Community Medicine: Miraj khaini and corporate diversification", "https://doi.org/10.4103/ijcm.ijcm_938_25", "scientific"), source("miraj-country-report", "Vital Strategies: Hidden in Plain Sight, headquarters of Miraj Group", "https://www.vitalstrategies.org/wp-content/uploads/TERM_HiddeninPlainSight_December-2022.pdf", "industry")],
  },
  "pan-bahar": {
    country: "India",
    basis: { en: "DJ Group's brand history identifies Pan Bahar in the Jain family's Indian business, with the group office in New Delhi. Brand affiliation does not establish nicotine content of other products sharing this brand name.", zh: "DJ集团品牌沿革将Pan Bahar关联至Jain家族的印度业务，并列明新德里总部。品牌归属不代表同品牌其他产品均含尼古丁。" },
    sources: [source("pan-bahar-country-official", "DJ Group: Pan Bahar brand history and New Delhi headquarters", "https://www.djgroup.in/branding/", "manufacturer")],
  },
  lucy: {
    country: "United States",
    verifiedAt: reviewed202612,
    basis: { en: "Official legal terms identify Lucy Goods, Inc. at 2510 E Sunset Rd. Ste 5 #A626, Las Vegas, Nevada, United States. Contract manufacturing locations are tracked separately.", zh: "官网法律条款列明品牌运营主体 Lucy Goods, Inc. 位于美国内华达州拉斯维加斯（Las Vegas, NV）；代工制造地单独记录。" },
    sources: [source("lucy-legal-2026", "Lucy official legal & terms page", "https://lucy.co/pages/legal", "official-brand", reviewed202612)],
  },
  alp: {
    country: "United States",
    verifiedAt: reviewed202612,
    basis: { en: "Official terms & contact disclosures identify ALP Supply Co. LLC, a Delaware limited liability company located in Miami, Florida, United States.", zh: "官网条款与联系页列明 ALP Supply Co. LLC（特拉华州有限责任公司，位于美国佛罗里达州迈阿密）。" },
    sources: [source("alp-terms-2026", "ALP official terms & conditions", "https://alppouch.com/pages/terms-conditions", "official-brand", reviewed202612)],
  },
  rogue: {
    country: "United States",
    verifiedAt: reviewed202612,
    basis: { en: "Official site terms name Rogue Holdings, LLC / Swisher International, Inc. at 459 E. 16th St., Jacksonville, Florida, United States.", zh: "官网条款列明品牌主体 Rogue Holdings, LLC／Swisher International, Inc.，地址位于美国佛罗里达州杰克逊维尔。" },
    sources: [source("rogue-terms-2026", "Rogue official terms and conditions", "https://www.roguenicotine.com/terms-and-conditions", "official-brand", reviewed202612)],
  },
  fre: {
    country: "United States",
    verifiedAt: reviewed202612,
    basis: { en: "Official website terms and privacy disclosures identify Nu-X Ventures, LLC. and site manager National Tobacco Company, LP in Louisville, Kentucky, United States.", zh: "官网条款及隐私声明列明运营主体 Nu-X Ventures, LLC. 与网站管理方 National Tobacco Company, LP（美国肯塔基州路易斯维尔）。" },
    sources: [source("fre-official-2026", "FRE official website terms and Louisville KY disclosure", "https://frepouch.com/", "official-brand", reviewed202612)],
  },
  pixotine: {
    country: "United States",
    verifiedAt: reviewed202612,
    basis: { en: "Official terms of service identify Pixotine Products, Inc. under the laws and venue of Palm Beach County, Florida, United States.", zh: "官网服务条款列明品牌主体 Pixotine Products, Inc. 适用美国佛罗里达州法律与棕榈滩县管辖。" },
    sources: [source("pixotine-terms-2026", "Pixotine official terms of service", "https://pixotine.com/policies/terms-of-service", "official-brand", reviewed202612)],
  },
  klint: {
    country: "Sweden",
    verifiedAt: reviewed202612,
    basis: { en: "Habit Factory's corporate About page identifies KLINT as its flagship brand produced in-house at its factory in Stockholm, Sweden.", zh: "Habit Factory 官网明确将 KLINT 列为旗下自有品牌，并于瑞典斯德哥尔摩工厂研发生产。" },
    sources: [source("klint-habit-factory-2026", "Habit Factory: About Us & KLINT Stockholm factory", "https://www.habit-factory.com/our-story/", "manufacturer", reviewed202612)],
  },
  apres: {
    country: "Sweden",
    verifiedAt: reviewed202612,
    basis: { en: "Official Terms of Service identify Après Nicotine AB / Après Group AB (Swedish Reg. 559280-9403) in Stockholm, Sweden.", zh: "官网服务条款披露运营与商标主体 Après Nicotine AB／Après Group AB（瑞典注册号 559280-9403，斯德哥尔摩）。" },
    sources: [source("apres-terms-2026", "Après official Terms of Service (Stockholm, Sweden)", "https://apres.se/policies/terms-of-service", "official-brand", reviewed202612)],
  },
  "skruf-superwhite": {
    country: "Sweden",
    verifiedAt: reviewed202612,
    basis: { en: "Skruf Snus AB discloses its Stockholm headquarters (Tulegatan 15) and Swedish manufacturing plant in Sävsjö.", zh: "Skruf Snus AB 官网披露斯德哥尔摩总部及瑞典 Sävsjö 制造工厂。" },
    sources: [source("skruf-contact-2026", "Skruf Snus AB official contact & factory page", "https://skruf.se/kontakta-oss/", "manufacturer", reviewed202612)],
  },
  "oliver-twist": {
    country: "Denmark",
    verifiedAt: reviewed202612,
    basis: { en: "Official contact disclosure identifies House of Oliver Twist A/S (CVR 49298218) at Børstenbindervej 1, Odense M, Denmark.", zh: "官网联系信息列明主体 House of Oliver Twist A/S（丹麦企业号 49298218），位于丹麦欧登塞（Odense）。" },
    sources: [source("oliver-twist-contact-2026", "House of Oliver Twist A/S official contact page", "https://oliver-twist.dk/en/contact/", "manufacturer", reviewed202612)],
  },
};

export function applyResearchedAffiliation(brand: Brand): Brand {
  const entry = evidence[brand.id];
  return entry ? { ...brand, brandCountry: entry.country, brandCountryBasis: entry.basis, sources: [...brand.sources, ...entry.sources], lastVerified: entry.verifiedAt ?? reviewed } : brand;
}
