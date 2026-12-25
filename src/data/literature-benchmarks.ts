import type { Product } from "@/types/catalog";

// Verbatim published peer-reviewed measurements extracted from PubMed / PMC OA full text.
// Never extrapolate these figures as SKU-specific measurements for untested products.

export interface DissolutionRecord {
  key: string;
  brandId: string;
  brandLabel: string;
  testedProduct: string;
  inCatalog: boolean;
  matchKeywords: string[];
  weightG: number;
  weightSd: number;
  labelledMg: number;
  measuredMg: number;
  released60Pct: number;
  released60Sd: number;
  m0Mg: number;
  kMinInv: number;
  estReleased60Pct: number;
  solublePct?: number;
  moisturePct: number;
  pH: number;
  pHSd: number;
  waterActivity: number;
  porosityPct: number;
  particleMeanUm: number;
  poreSizeUm: number;
  f1VsOn?: number;
  f2VsOn?: number;
  color: string;
}

export const DISSOLUTION_STUDY = {
  pmid: "41495155",
  pmcid: "PMC12864968",
  doi: "10.1038/s41598-025-34556-5",
  citation: "Platt SP, Aldeek F, et al. Sci Rep. 2026;16(1):4406",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12864968/",
  disclosure: {
    en: "Author affiliation: Altria Client Services LLC. First-order release kinetics (R(t) = 100·(1 − e^(−kt))) fitted to 4–60 min dissolution tests (n = 12).",
    zh: "作者机构披露：Altria Client Services LLC。一级释放动力学曲线按论文 Table 2 的 k 值（4–60 min，n = 12，R(t) = 100·(1 − e^(−kt))）重绘。",
  },
};

export const DISSOLUTION_BENCHMARKS: DissolutionRecord[] = [
  {
    key: "zyn",
    brandId: "zyn",
    brandLabel: "Zyn",
    testedProduct: "Zyn Cool Mint 6 mg",
    inCatalog: true,
    matchKeywords: ["cool mint", "6"],
    weightG: 0.38,
    weightSd: 0.002,
    labelledMg: 6,
    measuredMg: 5.4,
    released60Pct: 96,
    released60Sd: 2,
    m0Mg: 5.35,
    kMinInv: 0.103,
    estReleased60Pct: 97,
    solublePct: 78.26,
    moisturePct: 3.52,
    pH: 7.62,
    pHSd: 0.01,
    waterActivity: 0.56,
    porosityPct: 63.21,
    particleMeanUm: 367.57,
    poreSizeUm: 67.95,
    f1VsOn: 14.3,
    f2VsOn: 52.9,
    color: "#135d43",
  },
  {
    key: "on",
    brandId: "on",
    brandLabel: "on!",
    testedProduct: "on! Mint 8 mg",
    inCatalog: true,
    matchKeywords: ["mint", "8"],
    weightG: 0.25,
    weightSd: 0.009,
    labelledMg: 8,
    measuredMg: 8.2,
    released60Pct: 98,
    released60Sd: 4,
    m0Mg: 8.38,
    kMinInv: 0.08,
    estReleased60Pct: 97,
    solublePct: 66.35,
    moisturePct: 4.48,
    pH: 8.62,
    pHSd: 0.16,
    waterActivity: 0.57,
    porosityPct: 48.11,
    particleMeanUm: 334.45,
    poreSizeUm: 49.22,
    color: "#1d1d1f",
  },
  {
    key: "rogue",
    brandId: "rogue",
    brandLabel: "Rogue",
    testedProduct: "Rogue Spearmint 6 mg",
    inCatalog: true,
    matchKeywords: ["spearmint", "6"],
    weightG: 0.69,
    weightSd: 0.043,
    labelledMg: 6,
    measuredMg: 6.2,
    released60Pct: 72,
    released60Sd: 5,
    m0Mg: 4.595,
    kMinInv: 0.078,
    estReleased60Pct: 97,
    solublePct: 41.21,
    moisturePct: 14.7,
    pH: 7.43,
    pHSd: 0.17,
    waterActivity: 0.65,
    porosityPct: 38.62,
    particleMeanUm: 562.28,
    poreSizeUm: 73.43,
    f1VsOn: 2.9,
    f2VsOn: 81.0,
    color: "#2563eb",
  },
  {
    key: "velo",
    brandId: "velo",
    brandLabel: "Velo",
    testedProduct: "Velo Spearmint 7 mg",
    inCatalog: true,
    matchKeywords: ["spearmint", "7"],
    weightG: 0.33,
    weightSd: 0.043,
    labelledMg: 7,
    measuredMg: 4.6,
    released60Pct: 88,
    released60Sd: 7,
    m0Mg: 4.297,
    kMinInv: 0.057,
    estReleased60Pct: 94,
    solublePct: 64.41,
    moisturePct: 6.62,
    pH: 8.98,
    pHSd: 0.05,
    waterActivity: 0.56,
    porosityPct: 45.84,
    particleMeanUm: 503.85,
    poreSizeUm: 49.92,
    f1VsOn: 14.5,
    f2VsOn: 47.3,
    color: "#0e7490",
  },
  {
    key: "volt",
    brandId: "volt",
    brandLabel: "Volt",
    testedProduct: "Volt Spearmint Breeze 8.3 mg",
    inCatalog: false,
    matchKeywords: ["spearmint breeze", "8.3"],
    weightG: 0.64,
    weightSd: 0.022,
    labelledMg: 8.3,
    measuredMg: 8.9,
    released60Pct: 89,
    released60Sd: 3,
    m0Mg: 8.225,
    kMinInv: 0.056,
    estReleased60Pct: 96,
    solublePct: 59.75,
    moisturePct: 37.18,
    pH: 8.47,
    pHSd: 0.02,
    waterActivity: 0.92,
    porosityPct: 39.0,
    particleMeanUm: 658.83,
    poreSizeUm: 104.81,
    f1VsOn: 14.9,
    f2VsOn: 46.6,
    color: "#7c3aed",
  },
  {
    key: "dryft",
    brandId: "dryft",
    brandLabel: "Dryft",
    testedProduct: "Dryft Spearmint 7 mg",
    inCatalog: false,
    matchKeywords: ["spearmint", "7"],
    weightG: 0.37,
    weightSd: 0.015,
    labelledMg: 7,
    measuredMg: 5.7,
    released60Pct: 90,
    released60Sd: 7,
    m0Mg: 5.695,
    kMinInv: 0.042,
    estReleased60Pct: 90,
    solublePct: 68.03,
    moisturePct: 3.71,
    pH: 8.31,
    pHSd: 0.1,
    waterActivity: 0.56,
    porosityPct: 45.36,
    particleMeanUm: 537.65,
    poreSizeUm: 52.73,
    f1VsOn: 22.6,
    f2VsOn: 38.2,
    color: "#b45309",
  },
  {
    key: "loop",
    brandId: "loop",
    brandLabel: "Loop",
    testedProduct: "Loop Mint Mania 9.4 mg",
    inCatalog: true,
    matchKeywords: ["mint mania", "9.4"],
    weightG: 0.6,
    weightSd: 0.024,
    labelledMg: 9.4,
    measuredMg: 9.1,
    released60Pct: 38,
    released60Sd: 2,
    m0Mg: 4.74,
    kMinInv: 0.021,
    estReleased60Pct: 72,
    moisturePct: 26.64,
    pH: 8.62,
    pHSd: 0.01,
    waterActivity: 0.87,
    porosityPct: 55.74,
    particleMeanUm: 626.74,
    poreSizeUm: 74.78,
    f1VsOn: 34.4,
    f2VsOn: 27.8,
    color: "#dc2626",
  },
];

export const MALLOCK_STUDY = {
  pmid: "38378209",
  doi: "10.1136/tc-2022-057280",
  citation: "Mallock N, et al. Tob Control. 2024;33(2):193–199 (BfR Germany)",
  url: "https://pubmed.ncbi.nlm.nih.gov/38378209/",
  sampleSize: 44,
  manufacturers: 20,
  nicotineMinMg: 1.79,
  nicotineMaxMg: 47.5,
  medianWeightG: 0.643,
  medianPh: 8.8,
  medianFreeBasePct: 86,
  tsnaDetectedCount: 26,
  maxNnnNgPerPouch: 13,
};

export const PERMEATION_STUDY = {
  pmid: "41078756",
  pmcid: "PMC12509121",
  doi: "10.1021/acsomega.5c06007",
  citation: "Li XS, Aldeek F, et al. ACS Omega. 2025;10(39):45644–45655",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12509121/",
  disclosure: {
    en: "Author affiliation: Altria Client Services LLC. USP-4 dissolution and Side-Bi-Side porcine buccal mucosa permeation across 3 artificial salivas (pH 5–10).",
    zh: "作者机构披露：Altria Client Services LLC。基于 USP-4 溶出与猪颊黏膜扩散池（pH 5–10，三种人工唾液）。",
  },
  samples: [
    { name: "Zyn 6 mg Cool Mint", productPh: 8.22, concOrthana30Min: "0.60 ± 0.01 mg/mL" },
    { name: "Dryft 7 mg Spearmint", productPh: 8.32, concOrthana30Min: "0.45 ± 0.01 mg/mL" },
    { name: "Velo 4 mg Mint", productPh: 7.40, concOrthana30Min: "0.38 ± 0.04 mg/mL" },
  ],
};

export const SENSORY_STUDY = {
  pmid: "42303314",
  pmcid: "PMC13454924",
  citation: "Peraza N, Tackett AP, et al. Tob Control. 2026 (N = 22 young adults)",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13454924/",
  ws3Rows: [
    { variant: "ZYN Chill 3 mg", nicMg: "2.89 ± 0.14", ws3Mg: "0.25 ± 0.00" },
    { variant: "ZYN Chill 6 mg", nicMg: "5.61 ± 0.33", ws3Mg: "0.24 ± 0.03" },
    { variant: "ZYN Smooth 3 mg", nicMg: "2.84 ± 0.12", ws3Mg: "ND" },
    { variant: "ZYN Smooth 6 mg", nicMg: "5.54 ± 0.04", ws3Mg: "ND" },
    { variant: "ZYN Classic 3 mg", nicMg: "2.88 ± 0.03", ws3Mg: "0.24 ± 0.02" },
    { variant: "ZYN Classic 6 mg", nicMg: "5.94 ± 0.07", ws3Mg: "0.25 ± 0.01" },
    { variant: "ZYN Original 3 mg", nicMg: "2.77 ± 0.11", ws3Mg: "ND" },
    { variant: "ZYN Original 6 mg", nicMg: "6.15 ± 0.19", ws3Mg: "ND" },
  ],
  ratings: [
    { metricEn: "Cooling", metricZh: "清凉感", chill: 23.05, classic: 19.96, original: 3.46, note: "p < 0.001 / <0.01" },
    { metricEn: "Minty flavor", metricZh: "薄荷感", chill: 14.14, classic: 18.68, original: 1.46, note: "Classic p = 0.02" },
    { metricEn: "Tingling", metricZh: "刺麻感", chill: 18.68, classic: 13.77, original: 19.00, note: "Chill/Orig p = 0.02" },
    { metricEn: "Appeal", metricZh: "主观偏好", chill: 6.24, classic: 6.47, original: 1.81, note: "n.s." },
  ],
};

export const COOLING_STUDY = {
  pmid: "37380351",
  pmcid: "PMC10753027",
  citation: "Jabba SV, Jordt SE, et al. Tob Control. 2025;34(1):106–110",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10753027/",
};

export function matchDissolutionBenchmark(product: Product): DissolutionRecord | undefined {
  return DISSOLUTION_BENCHMARKS.find((item) => item.brandId === product.brandId);
}

/** Distinguishes a close flavor+strength literature match (still different batch/lot) from another SKU of the same brand. */
export function dissolutionMatchRelation(
  product: Product,
  benchmark: DissolutionRecord,
): "same-flavor-strength" | "same-brand-other-sku" {
  const name = product.productName.toLowerCase();
  const [flavorToken, strengthToken] = benchmark.matchKeywords;
  const strengthVal =
    product.nicotine?.nicotineStrengthMg ?? product.nicotine?.nicotinePerUnit;
  const strengthMatch =
    strengthVal !== undefined
      ? Math.abs(strengthVal - Number(strengthToken)) < 0.05
      : name.includes(strengthToken);
  return name.includes(flavorToken) && strengthMatch
    ? "same-flavor-strength"
    : "same-brand-other-sku";
}

/** ZYN-only sensory/WS-3 literature study guard — never render on non-ZYN brands. */
export function hasSensoryStudyMatch(product: Product): boolean {
  return product.brandId === "zyn";
}

/** Checks whether the viewed ZYN SKU is one of the exact US flavors (Chill/Smooth/Classic/Original, 3 or 6 mg) tested in PMC13454924. */
export function sensoryMatchRelation(
  product: Product,
): "tested-line-batch-diff" | "other-zyn-line" {
  const name = product.productName.toLowerCase();
  const isTestedFlavor = /\b(chill|smooth|classic|original)\b/.test(name);
  const strengthVal =
    product.nicotine?.nicotineStrengthMg ?? product.nicotine?.nicotinePerUnit;
  const isTestedDose = strengthVal === 3 || strengthVal === 6;
  return isTestedFlavor && isTestedDose ? "tested-line-batch-diff" : "other-zyn-line";
}

/** Henderson–Hasselbalch theoretical unprotonated free-base fraction for nicotine (pKa 8.02 at 25°C, 7.81 at 37°C). */
export function nicotineFreeBasePct(ph: number, pKa = 8.02): number {
  return 100 / (1 + Math.pow(10, pKa - ph));
}
