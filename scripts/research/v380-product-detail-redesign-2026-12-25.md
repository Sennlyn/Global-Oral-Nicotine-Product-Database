# V3.8.0 产品详情页重构与三层证据隔离记录（2026-12-25）

## 问题诊断（来自用户反馈与实机排查）
1. **排版杂乱、套框过多**：首屏上方存在 `ICEBERG · Medium` 眉标与浮动等宽 `ID`；全页同时混用圆角灰图框、圆角灰 KPI 盒、米黄实验盒、白底边框图表盒、带灰底表头边框表、嵌套公式子盒及粗黑线参数表。
2. **留白不均**：`paper-header` 左图框高于右参数列产生右下空白；`atlas-grid-2` 中 `PhysicalFormSchematic`（`340×190`）被右侧更长的 `SpecPercentileRadar` 拉高出现上下留白。
3. **测试数据归属混淆**：
   - 将 `PMC12864968` 同品牌他品样本（如 viewing `ZYN Black Cherry 6 mg` 时展示 `Zyn Cool Mint 6 mg` 及 7 品牌混合曲线）与本品信息并排在相似白框内；
   - 库外样本 `Volt` / `Dryft` 未标注来源差异；
   - 通用 `pH` 解离滑块默认停在 `pH 7.0` 并置于结构图谱中，易被误读为当前产品实测 pH；
   - `PhFreeBaseCurveChart` 标题标注 `pKa = 8.01`，而函数默认使用 `8.02`（25°C）。

## 核心重构内容（分支 `gemini/product-detail-v38-2026-12-25`）
1. **统一 `pd-*` 布局与 4px 间距节律（`src/app/globals.css`）**：
   - 均衡双栏首屏：1:1 无边框 `#f5f5f7` 展台 + 右侧居中标题、单行文本元信息（移除眉标、浮动 ID 与 4 枚胶囊标签）、上下细线 4 项核心指标条、同口味规格切换胶囊。
   - 新增粘滞章节导航 `.pd-toc`（`标称参数` / `结构与定位` / 按需显示 `文献参考` 或 `实测与文献` / `市场与来源`）。
   - `#specs` 标称参数固定置顶（4 组 Apple Tech Specs 横向分组，`Record ID` 独占全宽行避免断词），紧随无嵌套框的行内质量/整包计量核验条。
   - `#atlas` 两侧 `.pd-visual-well` 固定等高（`248px`）对齐；`SeriesLadderAndFlavorMap` 去除外框直接落于白底；通用 Henderson–Hasselbalch 解离工具改为默认折叠 `<details>` 抽屉并提供 `pH 6.5 / 7.0 / 8.0 / 8.6 / 9.0` 预设与 `25°C / 37°C` 切换，标注「不含本品数据」。
   - 保留 `.paper-two-col-table` 与 `.paper-kv`，确保 `/brands/[slug]` 零回归。
2. **严格三层证据隔离（`src/data/literature-benchmarks.ts`、`src/components/products/product-detail.tsx`、`src/components/products/product-research-charts.tsx`）**：
   - **本品标称/换算**：纯白底 + 细线排版。
   - **本品实测（精确同 SKU）**：仅 `product.historicalMeasurements`（全库 3 款：Ariva Wintergreen / Stonewall Java / Camel Orbs Fresh，Lawler 2013）显示翠绿底边框 + `本品实测` 徽章。
   - **非本品 · 文献参考**：暖石底色（`#f7f5f0`）+ `非本品 · 文献参考` 徽章；新增 `dissolutionMatchRelation()` 与 `sensoryMatchRelation()` 区分同口味近批与同品牌他品，顶置「当前查看 vs 论文受测样本」双栏对照条并单独列出受测样本 6 项指标；`跨品牌文献对照` 独立成区并将 `Volt` / `Dryft` 标注为 `库外样本`；修复 `PhFreeBaseCurveChart` `pKa = 8.02` 一致性。
   - 无匹配实测数据时完全隐藏 `#studies`，并在 `#sources` 底部明确说明不借用其他品牌实验曲线。
3. **浏览器实机验收与微调**：
   - 首轮 QA 发现 4 处细节并全部修复：`.pd-study-canvas` 因左侧 7 枚图例换行错位 `32px`（统一 `.pd-legend-row` 桌面端最小高度并顶对齐）、`.pd-toc` 透字（提升至 `0.96` 不透明度）、参考文献 `↗` 孤行换行（使用 `\u2060` 连接与内联 SVG 定位）、长 `Record ID` 断词换行（改为 `is-span-2` 全宽行）。

## 校验命令与结果
- `pnpm typecheck`：0 错误
- `pnpm lint`：0 错误
- `node scripts/audit-catalog.cjs`：`failures: []`（1,081 变体 / 72 品牌 / 637 系列 / 1,018 精确匹配图片）
- `node scripts/audit-country-classification.cjs`：`result: "pass"`
- `impeccable detect --json --changed`：`[]`
- `pnpm exec next build --webpack`：`1218/1218` 静态页面构建通过
- 未合并/未推送 `main`，等待用户验收确认。
