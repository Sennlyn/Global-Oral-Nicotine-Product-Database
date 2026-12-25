# V3.10.0 — 分类体系核对、专利/文献/评测补源与研发趋势分析（2026-12-25）

本轮使用三路只读 Swarm 并行调研（`taxonomy-auditor`、`market-spec-scout`、`patent-lit-scout`）完成全库 `1,081` 款变体 / `637` 个系列的分类核对、零记录形态实例考证、主流品牌官网规格交叉核验、专利与 2024–2026 同行评议文献检索，以及中性第三方评测整理。

> **核验边界说明**：`patents.google.com` 在沙盒环境中返回 HTTP 503（Justia/FPO 返回 403，WIPO Patentscope 返回非可解析页面壳），因此专利著录项通过检索结果对 Google Patents / Justia / EPO / HK IPD 摘要交叉核对，未能确证专利号的商业化产品一律保留缺口，不作猜测。全部 PubMed 元数据、PMID、PMCID、DOI、作者单位与利益冲突（COI）均直接自 NCBI E-utilities（`esearch`/`esummary`/`efetch`）拉取。

---

## 一、分类体系核对与修正（`1,081` 变体 / `637` 系列）

### 1.1 修正动作

1. **Perlz（7 SKU）归类修正**：`src/data/ngp-expansion.ts` 中 `perlz-*`（`Dissolvable oral nicotine pearl`，`formatId: "bead-pellet"`，`spec.kind: "particulate"`，`shape: "spherical"`）原置于 `other-oral-nicotine`（其 `typicalFormats` 仅为 `["stick"]`），与 `nicotine-lozenges-solids` 明确包含 `bead-pellet` 及 `"Pearl"` 子类不一致。本轮迁入 **`nicotine-lozenges-solids`**。
2. **Oliver Twist `typicalFormats` 对齐**：`src/data/categories.ts` 中 `oral-smokeless-tobacco.typicalFormats` 增补 `"bead-pellet"`（对应 `oliver-twist-*` 8 款切段咀嚼烟粒；注：该品由绞制烟绳切粒而成，属咀嚼型而非球形速溶珠，后续可进一步细化形态描述）。
3. **无隐患确认项**：`containsTobacco` 零错配（`tobaccoMismatch = 0`）；`iceberg-grape-gum-100mg` / `killa-bubblegum` 等属袋装口味名而非口香糖；`skoal-dry-*` / `taboka-*` 属袋装干鼻烟；`pixotine-*`（4）为 `other-oral-nicotine | stick`；`zar-airpouch-*`（42）与 `iceberg-strip-*`（5）为 `nicotine-films | film`；`nic-nac-*`（18）为 `lozenge`；`zyn-melts-*`（4）为 `tablet`。
4. **已知内部 schema 差异（记录未改数据）**：`oral-smokeless-tobacco | pouch`（46 条）中，22 条现行记录采用 `spec.kind: "pouch"`，另有 24 条（含 Camel Snus、Marlboro Snus、Skoal Dry、Taboka、Zerostyle Snus 及 4 条历史 portion）采用 `spec.kind: "tobacco"`。

### 1.2 修正后统计（6 个产品类别 · 13 种物理形态）

| 类别 ID | 变体数 | 系列数 | 较调整前变化 |
|---|---:|---:|---|
| `nicotine-pouches` | 884 | 505 | — |
| `nicotine-films` | 49 | 18 | — |
| `nicotine-gum-confectionery` | 26 | 12 | — |
| `nicotine-lozenges-solids` | **40** | **22** | `+7`（迁入 Perlz） |
| `oral-smokeless-tobacco` | 78 | 76 | — |
| `other-oral-nicotine` | **4** | **4** | `-7`（仅保留 Pixotine） |
| **合计** | **1,081** | **637** | **0 遗失 / 0 未知 ID** |

| 物理形态 ID | 变体数 | 系列数 | 状态 |
|---|---:|---:|---|
| `pouch` | 930 | 549 | 在库 |
| `film` | 50 | 19 | 在库 |
| `lozenge` | 28 | 12 | 在库 |
| `gum` | 26 | 12 | 在库 |
| `bead-pellet` | 15 | 15 | 在库（Perlz 7 + Oliver Twist 8） |
| `tablet` | 14 | 12 | 在库 |
| `loose` | 11 | 11 | 在库 |
| `stick` | 7 | 7 | 在库 |
| `hard-candy` | 0 | 0 | 预留 |
| `gummy` | 0 | 0 | 预留 |
| `granule` | 0 | 0 | 预留 |
| `powder` | 0 | 0 | 预留 |
| `plug` | 0 | 0 | 预留 |

### 1.3 5 种零记录物理形态的真实世界实例考证

| 形态 ID | 是否有真实可溯源产品 | 代表实例与性质 | 说明 |
|---|---|---|---|
| `plug` | 是 | *Days Work*、*Red Man Plug*、*Levi Garrett Plug*、*Cannon Ball Plug*（美国现行压块咀嚼烟草）；*Brown's Mule*（停售） | 补入前需逐款在厂商官网复核当前包装克重 |
| `powder` | 是 | 南亚 *Mishri* / *Tapkeer* / *Gul*（烟粉类洁牙/口含烟草）；美国干鼻烟 *W.E. Garrett* / *Tube Rose* / *Bruton* / *Dental* | 排除糊状 *Gudakhu* 及非烟草草本牙粉 *Lal Dant Manjan*；美国干鼻烟需区分鼻用/口含标注 |
| `granule` | 是 | *Gutka* / *Gutkha*（南亚干颗粒烟草与槟榔混合物，印度多邦禁用） | 区别于切碎烟叶 *Khaini*、薄片 *Zarda* 及已归入 `bead-pellet` 的 *Oliver Twist* |
| `gummy` | 仅历史/未经授权 | *Krave Nic* 尼古丁软糖（VPR Brands，2022-08-18 FDA 警告信后下架，1 mg/粒 × 12 粒） | 无获批现行消费级或医药级尼古丁软糖 |
| `hard-candy` | 边界/仅历史 | 2002 年配制尼古丁棒棒糖 *NicoPop* / *Likatine*（FDA 叫停）；*Ariva* / *Stonewall* 实为压片速溶烟草（宜归 `lozenge`/`tablet`） | 现行无获批 NRT“硬糖”，保持诚实 0 记录 |

---

## 二、规格表述澄清、Bug 修复与全库缺口统计

### 2.1 全站重量与剂量标签统一（响应 `zyn-us-coolmint-6mg` 提问）

以 `ZYN Cool Mint 6 mg`（15 袋/罐）为例：
- `6 mg` = **单袋尼古丁**（每小袋标称活性尼古丁含量）。
- `15 mg/g` = **尼古丁浓度**（`6 mg ÷ 0.4 g`）。
- `400 mg` = **单袋净重（含基质）**（每小袋内容物与载体总重 `0.40 g`，含纤维素、盐、香料、水分等，并非尼古丁重量）。
- `90 mg` = **整罐尼古丁总量**（`6 mg × 15 袋`；整罐内容物总净重为 `6 g`，而非 `90 mg`）。

同步修复：
- `src/components/products/product-detail.tsx`：首屏指标更名为 `单袋/单份尼古丁`、`尼古丁浓度`、`单袋/单份净重`、`整罐/整包尼古丁总量` 并附 `title` 说明。
- `src/components/products/product-engineering-visuals.tsx`：`SpecPercentileRadar` 六维标签与首屏及 `MassDoseAccountingBar` 统一。
- `src/lib/catalog.ts` & `src/lib/i18n.ts`：去重 `unitWeightMg` 与 `portionWeightMg` 同时存在时产生的 **76 条重复重量行**（涉及 `baron`、`cuba`、`helwit`、`iceberg`、`killa`、`pablo`）；并将 `netWeightG` 明确标注为 `整包净重（含基质，g）`。

### 2.2 `PhysicalFormSchematic` 实录尺寸解析修复

`src/components/products/product-engineering-visuals.tsx` 原仅按 `"mini"`/`"slim"` 关键词匹配，导致 ZYN US 20 条实录 `"28 × 14 × 4.5 mm"` 的记录被回退为 `"≈34 × ≈10 mm"`（`H 未公开`）。本轮改为优先解析 `pouchSize` 中的显式 `L × W × H mm` 数值，准确显示实录尺寸并标注 `本条记录已载明的公开尺寸规格`。

### 2.3 全库数值字段缺口（1,081 条）

- **缺少 `unitWeightMg`**：`923` 条（`158` 条有值；`923` 中含 `11` 条 `loose`，其余 `912` 条为预分装待补；`nicorak-oral-film-2-5mg-historical` 仅含 `filmWeightMg: 82.5`）。
- **缺少 `netWeightG`**：`923` 条（与 `unitWeightMg` 缺失集合完全重合，XOR = 0）。
- **缺少 `nicotinePerGram`**：`871` 条（`210` 条有值；另有 `57` 条同时有 `nicotinePerGram` 与单份剂量但缺单份净重）。
- **缺少 `totalNicotine`**：`377` 条（`704` 条有值；`portionsPerCan`: `638`，`piecesPerPack`: `96`）。
- **算术一致性核验**：`unitWeightMg × 份数 vs netWeightG`（容差 `0.05 g`）、`剂量 × 份数 vs totalNicotine`、`剂量 / unitWeightG vs nicotinePerGram` **零冲突**。
- **单品诚实缺口确认**：
  - `velo-max-cool-mint-8-mg`：`velo.com` 未公开单袋与整罐净重（第三方摘录存在 `~10.6–12 g` 分歧），暂留空不填入；且 `VELO MAX` 不在 FDA PMTA 授权范围内（授权仅覆盖 24 款 Velo Mini 4 mg）。
  - `launchDate`：全库 `1,081` 款均无确切逐 SKU 上市日期（`YYYY-MM-DD`），保留未载状态不伪造前缀。
  - `product-image-manifest.json`（`954` 行）：暂未收录多视角实拍图（`0` 条），仅保留 `galleryImages` 可选扩展接口。
  - **尺寸警惕**：`vividpouches.com` 所列 ICEBERG `60 × 20.9 mm` 等疑为展开袋膜尺寸，未核实前不入库。

---

## 三、主流品牌关键事实交叉核验（`market-spec-scout`）

- **`on! PLUS`（Altria / Helix）**：区分美版（`14` 袋/圆罐，`NICOSILK™` 网布，`6/9/12 mg`）与欧/瑞/英版（`20` 袋/罐）；2025-12-19 FDA 签发 6 款 MGO（不含 12 mg），2026 年推进全美扩张。
- **`VELO MAX`（US）**：2026 年 9 月亮相（2FIRSTS NACS 2026 报道），高湿软袋 `20` 袋/罐（`8/12 mg`），未获 FDA 授权。
- **`NOAT`（Sweden）**：`10 g`/纸盒（`~0.5 g`/袋），燕麦+纤维素无微塑料基质，标称目标 pH `6.0–7.5`，双侧滑盖纸盒。
- **`PERLZ`（JTI, UK）**：`~7 mm` 多层口溶珠，30 粒按压盒 `8 g`（`~0.267 g`/粒）/ 10 粒平袋 `2.6 g`（`~0.26 g`/粒），`1` 与 `2 mg/g`；Haypp UK 上架记录：2026-07-31 / 2026-08-17。
- **`ZAR AirPouch`**：`~0.1 mm` 超薄 `DuraPress™` 口含膜，按强度区分单片净重（`Fresh Mint 3 mg` = `0.045 g`/片，`Citrus 16 mg` = `0.1 g`/片）。
- **`KLAR`（Emplicure）**：`SERATEK™` 生物陶瓷载体，Mini `8.0–8.5 g`、Mini ExStrong/Slim `12.0–12.5 g`。
- **`Rogue`**：`roguenicotine.com` 明确标注 `0.48 oz (13.5 g)`/罐（`20` 袋，`~675 mg`/袋）。
- **第三方中性评测（7 条，已写入 `src/data/rd-trends.ts`）**：覆盖 `on! PLUS`、`NOAT`、`Rogue`、`LOOP`、`ICEBERG`、`ZAR AirPouch`、`PERLZ`。

---

## 四、已核验专利（10 项，`src/data/rd-trends.ts`）

| 公开号 | 申请人 | 技术主题 | 关键时间节点 |
|---|---|---|---|
| `WO2023187223A1` (`US20250280866A1`) | Emplicure AB | 化学键合多孔钙基生物陶瓷载体（`SERATEK™` / `KLAR`） | WO 2023-10-05 / US 2025-09-11 |
| `US11975514B2` | Altria Client Services LLC | 弹性复合载体膜层（`on! PLUS™` 法定专利标识，摘要未现商标词） | 授权 2024-05-07 |
| `US12295412B2` | Altria Client Services LLC | 干基质+甘油酯油相双相口含袋填充 | 授权 2025-05-13 |
| `WO2021116884A1` | Nicoventures Trading Ltd (BAT) | 多层复合非织造袋膜 | 公开 2021-06-17 |
| `US20210169138A1` | Nicoventures Trading Ltd (BAT) | 黏胶/剑麻/聚酯纤维透湿无纺布 | 公开 2021-06-10 |
| `WO2018197454A1` | Swedish Match North Europe AB (PMI) | 含甘油三酯风味保留湿型尼古丁袋 | 2018-04-24 申请 |
| `US10799451B2` | Nicoccino AB | 藻酸盐水溶性黏膜粘附口含膜（原位游离态调节） | 授权 2020-10-13 |
| `US20190174812A1` | Fertin Pharma A/S (PMI) | `<60 s` 崩解 / `<90 s` 溶解口崩压片 | 公开 2019-06-13 |
| `WO2024246291A1` | Noat Sweden AB | 燕麦纤维/燕麦粉无烟袋基质 | 公开 2024-12-05 |
| `US12642292B2` (`WO2022229926A1`) + `US20260208925A1` | Nicoventures Trading Ltd (BAT) | 多隔室袋体与带锁定废袋仓双仓容器 | 授权 2026-06-02 / 公开 2026-07-23 |

- **排错记录（避免误引）**：`WO2022219310A1` 属 **Zanoprima Lifesciences**（非 Emplicure）；`US20220386689A1` 属 **R.J. Reynolds**（非 Nicoventures）；`US20190174812A1` 属 **Fertin Pharma / PMI**（非 Emplicure）。
- **明确缺口**：`ZAR DuraPress™`、`JTI PERLZ`、`ZYN Melts`、`VELO Shift` 六边形生物基罐与 `VELO WRKS` 双口味分仓罐目前未核实到可唯一对应的具体公开号，按产品发布而非专利处理。

---

## 五、2024–2026 同行评议文献（8 篇入库 + 3 篇备选，均未与既有 5 篇重复）

入库 `src/data/rd-trends.ts` 的 8 篇 PubMed 文献（COI 已逐篇披露）：
1. `PMID 42941151` / `PMC13707332`（Engqvist, *Materials* 2026）— ONP 递送物理化学综述（**企业资助：Emplicure AB**）。
2. `PMID 42243348` / `PMC13478309`（Knopp et al., *Sci Rep* 2026）— µDISS 动态 pH 溶出预测 PK（**含 Altria 共同作者 5/7**）。
3. `PMID 42159066` / `PMC13220287`（Han et al., *Addiction* 2026）— 20 款 ZYN/on! 双盲交叉感官试验，剂量负相关与 pH 倒 U 型曲线（**独立学术**）。
4. `PMID 40598715` / `PMC12291100`（Keller-Hamilton et al., *Addiction* 2025）— FBN 27.4% (Rogue) vs 70.2% (Zyn) 随机交叉 PK（**独立学术**）。
5. `PMID 39542719` / `PMC12075619`（Tran et al., *Tob Control* 2026）— CDC 检测 70 款美国 TFN 跨 5 形态总尼古丁与游离态比例（**独立学术**）。
6. `PMID 41579531`（Staaf et al., *Drug Alcohol Depend* 2026）— 干/湿袋风味对 PK 与主观偏好的两项 9 周期交叉试验（**企业研究：Swedish Match / PMI**）。
7. `PMID 40781988` / `PMC12709140`（Azzopardi et al., *J Clin Pharmacol* 2026）— 11/20 mg 使用时长与唾液吐出回收试验（**企业研究：BAT**）。
8. `PMID 39656927` / `PMC12466937`（Jabba et al., *Nicotine Tob Res* 2026）— 美国 Zyn/on!/Velo 人工甜味剂 LC-MS 定量与偏好机制（**独立学术**）。

**未入核心表的备选已核验独立文献（3 篇）**：
- `PMID 41246258` / `PMC12617622`（Heshmati et al., *Drug Alcohol Depend Rep* 2025）— 4 mg 尼古丁袋 PK 荟萃分析（`AUC` 达卷烟 `91.73%`，`Cmax` `69.15%`，`Tmax` `20–65 min`）。
- `PMID 38841367` / `PMC11150668`（Mallock-Ohnesorg et al., *Front Pharmacol* 2024，德国 BfR）— 30 mg 高剂量袋临床 PK。
- `PMID 42385886`（Kralj et al., *Food Chem Toxicol* 2026）— 半挥发萜烯与次生物碱唾液转移研究。

**预印本排除**：`PMID 42800921` / `PMC13613489`（Jabba et al., *bioRxiv* 2026-11-13）尚未同行评议，未列入同行文献表。此外，PubMed 对 `bioceramic` / `SERATEK` / `oral thin film` / `oat fiber` 的商品化 SKU 级临床文献除综述 `PMID 42941151` 外暂无检索命中。
