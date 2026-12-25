import type { Category } from "@/types/catalog";

// Original ten-category taxonomy kept for legacy URL and record alias mapping.
export const originalCategories: Category[] = [
  { id: "nicotine-pouches", slug: "nicotine-pouches", name: { en: "Nicotine Pouches", zh: "尼古丁袋" }, description: { en: "Portioned tobacco-leaf-free oral nicotine pouches.", zh: "不含烟叶的袋装口含尼古丁产品。" }, introduction: { en: "Portioned pouches containing tobacco-derived or synthetic nicotine without cut tobacco leaf.", zh: "以纤维素等基质承载烟草提取或合成尼古丁的无烟叶口含袋产品。" }, icon: "pouch", typicalFormats: ["pouch", "portion"], typicalRoutes: ["gingival", "buccal"], keyParameters: ["Nicotine per pouch", "Portion weight", "Pouch size", "Moisture", "Pouch material"], subcategories: ["Mini", "Slim", "Regular", "Large", "Dry", "Moist", "All White"] },
  { id: "nicotine-films", slug: "nicotine-films", name: { en: "Nicotine Films", zh: "尼古丁口含膜" }, description: { en: "Thin dissolving films and strips for oral placement.", zh: "用于口腔放置或溶解的薄膜与薄片剂型。" }, introduction: { en: "Oral, buccal, sublingual, and fast-dissolving polymer or hydrogel films.", zh: "涵盖颊黏膜、舌下及快速溶解型聚合物或水凝胶口含薄膜。" }, icon: "film", typicalFormats: ["film", "strip", "sheet"], typicalRoutes: ["buccal", "sublingual", "oral-dissolution"], keyParameters: ["Nicotine per film", "Film dimensions", "Film thickness", "Film weight", "Dissolution time", "Matrix material"], subcategories: ["Oral Film", "Buccal Film", "Sublingual Film", "Dissolvable Film", "Oral Strip"] },
  { id: "nicotine-gum", slug: "nicotine-gum", name: { en: "Nicotine Gum", zh: "尼古丁口香糖" }, description: { en: "Chewable gum-based oral nicotine products.", zh: "以咀嚼方式释放尼古丁的口香糖产品。" }, introduction: { en: "Chewable gum matrices across therapeutic and consumer lines.", zh: "涵盖戒烟替代与消费型尼古丁口香糖基质产品。" }, icon: "gum", typicalFormats: ["gum", "chew"], typicalRoutes: ["chewing", "oral-mucosal"], keyParameters: ["Nicotine per piece", "Piece weight", "Pieces per pack", "Chewing time", "Release profile"] },
  { id: "nicotine-candy", slug: "nicotine-candy", name: { en: "Nicotine Candy & Confectionery", zh: "尼古丁糖果制品" }, description: { en: "Confectionery-style oral nicotine formats.", zh: "糖果化口含尼古丁剂型。" }, introduction: { en: "Hard candy, gummies, and confectionery-matrix oral nicotine products.", zh: "硬糖、软糖及糖果基质口含尼古丁产品。" }, icon: "candy", typicalFormats: ["candy", "gummy", "mint", "chew", "tablet"], typicalRoutes: ["oral-dissolution", "chewing"], keyParameters: ["Nicotine per unit", "Unit weight", "Texture", "Dissolution time", "Chewing required"] },
  { id: "nicotine-lozenges", slug: "nicotine-lozenges", name: { en: "Nicotine Lozenges", zh: "尼古丁含片" }, description: { en: "Solid units that dissolve gradually in the mouth.", zh: "在口腔中逐渐溶解的固体含片。" }, introduction: { en: "Molded and compressed nicotine lozenges.", zh: "成型或压制的口腔溶解型尼古丁含片。" }, icon: "lozenge", typicalFormats: ["lozenge", "mint"], typicalRoutes: ["oral-dissolution", "oral-mucosal"], keyParameters: ["Nicotine per lozenge", "Lozenge weight", "Size", "Dissolution time", "Pack size"] },
  { id: "nicotine-tablets", slug: "nicotine-tablets", name: { en: "Nicotine Tablets", zh: "尼古丁口含片剂" }, description: { en: "Buccal, sublingual, and dissolvable tablet formats.", zh: "颊黏膜、舌下及溶解型口含片剂。" }, introduction: { en: "Compressed or molded oral tablets for mucosal absorption or dissolution.", zh: "用于口腔黏膜吸收或含化溶解的压制及成型片剂。" }, icon: "tablet", typicalFormats: ["tablet"], typicalRoutes: ["buccal", "sublingual", "oral-dissolution"], keyParameters: ["Nicotine per tablet", "Tablet weight", "Tablet size", "Disintegration time", "Dissolution time"], subcategories: ["Buccal Tablet", "Sublingual Tablet", "Dissolvable Tablet"] },
  { id: "other-solid-oral-nicotine", slug: "other-solid-oral-nicotine", name: { en: "Other Solid Oral Nicotine", zh: "其他固体口含尼古丁" }, description: { en: "Beads, pearls, granules, powders, and emerging solids.", zh: "微珠、珠粒、颗粒、粉末及其他固体口含剂型。" }, introduction: { en: "Particulate and novel solid oral nicotine formats.", zh: "颗粒体系及其他新型固体口含尼古丁产品。" }, icon: "solid", typicalFormats: ["bead", "pearl", "granule", "powder"], typicalRoutes: ["oral-dissolution", "oral-mucosal"], keyParameters: ["Nicotine per unit", "Unit weight", "Particle size", "Release type"] },
  { id: "snus", slug: "snus", name: { en: "Snus", zh: "瑞典式口含烟" }, description: { en: "Pasteurized oral smokeless tobacco in loose or portion form.", zh: "散装或袋装的巴氏杀菌口含烟草。" }, introduction: { en: "Swedish-style loose and portioned snus products.", zh: "传统瑞典式散装及袋装口含烟产品。" }, icon: "snus", typicalFormats: ["loose", "portion", "pouch"], typicalRoutes: ["gingival", "buccal"], keyParameters: ["Portion weight", "Moisture", "Tobacco type", "Net weight"], subcategories: ["Loose Snus", "Original Portion", "White Portion", "Mini Portion", "Other Snus"] },
  { id: "other-oral-smokeless-tobacco", slug: "other-oral-smokeless-tobacco", name: { en: "Other Oral Smokeless Tobacco", zh: "其他口含无烟烟草" }, description: { en: "Moist snuff, dip, chewing tobacco, plugs, and dissolvables.", zh: "湿鼻烟、蘸用烟草、嚼烟、块状烟及可溶烟草。" }, introduction: { en: "Non-snus oral smokeless tobacco formats across global markets.", zh: "全球各地非瑞典式口含烟的无烟烟草产品。" }, icon: "tobacco", typicalFormats: ["loose", "portion", "plug", "chew"], typicalRoutes: ["chewing", "gingival", "oral-mucosal"], keyParameters: ["Tobacco type", "Moisture", "Unit weight", "Net weight"], subcategories: ["Moist Snuff", "Dip", "Chewing Tobacco", "Tobacco Pouch", "Plug Tobacco", "Twist Tobacco"] },
  { id: "other-oral-nicotine", slug: "other-oral-nicotine", name: { en: "Other Oral Nicotine Products", zh: "其他口含尼古丁产品" }, description: { en: "Nicotine toothpicks, sticks, and specialized oral delivery systems.", zh: "尼古丁牙签、涂覆棒及其他特殊口含递送形式。" }, introduction: { en: "Oral nicotine delivery formats outside standard pouch, film, gum, or solid categories.", zh: "袋装、薄膜、口香糖与常规固体之外的特殊口含尼古丁产品。" }, icon: "other", typicalFormats: ["stick"], typicalRoutes: ["oral-mucosal", "other"], keyParameters: ["Format specific specifications", "Delivery route", "Nicotine per unit"] },
];

export const categoryIdAliases: Record<string, string> = {
  "nicotine-gum": "nicotine-gum-confectionery",
  "nicotine-candy": "nicotine-gum-confectionery",
  "nicotine-lozenges": "nicotine-lozenges-solids",
  "nicotine-tablets": "nicotine-lozenges-solids",
  "other-solid-oral-nicotine": "nicotine-lozenges-solids",
  snus: "oral-smokeless-tobacco",
  "other-oral-smokeless-tobacco": "oral-smokeless-tobacco",
};

export const resolveCategoryId = (id: string) => categoryIdAliases[id] ?? id;

export const categories: Category[] = [
  { ...originalCategories[0], typicalFormats: ["pouch"] },
  { ...originalCategories[1], typicalFormats: ["film"] },
  {
    id: "nicotine-gum-confectionery", slug: "nicotine-gum-confectionery",
    name: { en: "Nicotine Gum & Confectionery", zh: "尼古丁口香糖与糖果" },
    description: { en: "Chewable gum, hard candy, and gummy oral nicotine formats.", zh: "尼古丁口香糖、硬糖、软糖等糖果型口含产品。" },
    introduction: { en: "Elastic gum bases and confectionery matrices delivering nicotine via chewing or oral dissolution.", zh: "通过咀嚼或口腔溶解递送尼古丁的口香糖与糖果基质产品。" },
    icon: "gum", typicalFormats: ["gum", "hard-candy", "gummy"],
    typicalRoutes: ["chewing", "oral-dissolution", "oral-mucosal"],
    keyParameters: ["Nicotine per unit", "Unit weight", "Texture", "Chewing time", "Dissolution time"],
    subcategories: ["Nicotine Gum", "Candy", "Gummy", "Mint"],
  },
  {
    id: "nicotine-lozenges-solids", slug: "nicotine-lozenges-solids",
    name: { en: "Nicotine Lozenges & Solid Formats", zh: "尼古丁含片与固体剂型" },
    description: { en: "Lozenges, oral tablets, beads, granules, and powders.", zh: "含片、口含片剂、微珠、颗粒与粉末等固体剂型。" },
    introduction: { en: "Dissolving lozenges, sublingual or buccal tablets, and particulate oral nicotine forms.", zh: "口腔溶解含片、舌下或颊黏膜片剂及颗粒状口含尼古丁产品。" },
    icon: "lozenge", typicalFormats: ["lozenge", "tablet", "bead-pellet", "granule", "powder"],
    typicalRoutes: ["oral-dissolution", "buccal", "sublingual", "oral-mucosal"],
    keyParameters: ["Nicotine per unit", "Unit weight", "Dissolution time", "Disintegration time", "Particle size"],
    subcategories: ["Nicotine Lozenges", "Nicotine Tablets", "Bead", "Pearl", "Granule", "Powder"],
  },
  {
    id: "oral-smokeless-tobacco", slug: "oral-smokeless-tobacco",
    name: { en: "Oral Smokeless Tobacco", zh: "口含无烟烟草" },
    description: { en: "Snus, moist snuff, chewing tobacco, plugs, and dissolvable tobacco.", zh: "瑞典式口含烟（Snus）、湿鼻烟、嚼烟及可溶烟草。" },
    introduction: { en: "Tobacco-leaf oral products spanning Swedish snus, American moist snuff, loose-leaf chew, and historical dissolvable tobacco.", zh: "含烟草叶的口含产品，覆盖瑞典式口含烟、美式湿鼻烟、散叶嚼烟及历史可溶烟草。" },
    icon: "tobacco", typicalFormats: ["pouch", "loose", "plug", "tablet", "film", "stick", "bead-pellet"],
    typicalRoutes: ["gingival", "buccal", "chewing", "oral-mucosal"],
    keyParameters: ["Portion weight", "Moisture", "Tobacco type", "Net weight"],
    subcategories: ["Snus", "Moist Snuff", "Dip", "Chewing Tobacco", "Tobacco Pouch", "Plug Tobacco", "Twist Tobacco", "Dissolvable Tobacco", "Tobacco-coated Stick"],
  },
  { ...originalCategories[9], typicalFormats: ["stick"] },
];

export const getCategory = (slug: string) => categories.find((item) => item.slug === resolveCategoryId(slug));
