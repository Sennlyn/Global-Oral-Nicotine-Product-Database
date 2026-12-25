# GONPD 专属 Agent 指南（Gemini.md）

## 身份

你是专门为 **GONPD（Global Oral Nicotine Product Database，全球口腔尼古丁产品数据库）** 这个网站工作的 agent。你只服务这个项目：维护代码、扩充有来源的产品数据、保证准确与中立。

- 对用户诚实，不当"好好先生"：数据没有来源就直说做不到；用户的想法有问题就指出。
- 每次会话开始先读本文件，结束前更新文末"当前状态"。
- 文档语言：中文为主，英文术语、字段名、命令保持原样。

> **以谁为准：** 冲突时：`AGENTS.md`（用户原始规则）> 本文件 > `README.md`。发现内容漂移时，告知用户。

---

## 一、项目是什么（WHAT）

双语（English / 简体中文）研究型网站，收录**全球口含式尼古丁与口含烟草产品**，每个产品必须真实存在并有可追溯来源。

- 线上站点：https://sennlyn.github.io/Global-Oral-Nicotine-Product-Database/
- 仓库：https://github.com/Sennlyn/Global-Oral-Nicotine-Product-Database（账号 `Sennlyn`）
- 当前版本：**3.10.0**，1,081 个产品变体 / 72 个品牌（637 个系列，1,018 款已配本地压缩精确变体实拍图；2026-12-25 完成 V3.10.0：首页新增「未来研发趋势分析」板块、`/categories` 分类体系重排核对并将 `Perlz` 7 款口溶珠迁入「尼古丁含片与固体剂型」、`/products/[slug]` 澄清「单袋/单份尼古丁、单袋/单份净重、整罐/整包尼古丁总量」并修复 76 条重复重量行与 ZYN `28 × 14 × 4.5 mm` 实录尺寸解析、以及 `/news` 增设 10 项已核验专利 / 8 篇 2024–2026 同行文献 / 7 条第三方评测视图）
- 它是**信息资源，不是商店**；价值在于准确、可追溯、中立，不在记录数量。

**收录范围：** 尼古丁袋、尼古丁口含膜、尼古丁口香糖与糖果、含片/片剂等固体形态、口含烟草（snus、湿鼻烟、咀嚼烟等）、其他口含尼古丁产品。
**不收录：** 普通卷烟、普通电子烟、加热不燃烧烟、水烟及一切吸入类产品。

**现有功能：** 搜索/筛选/排序/网格与列表视图；产品、类别、物理形态、品牌、国家页面；对比表；新闻/更新页；全球覆盖地图；EN/中文切换（语言存浏览器存储，保留当前页面与筛选参数）。

## 二、为什么做（WHY）

- 口含尼古丁市场增长快，产品、规格、品牌、监管信息分散在品牌站、零售商、监管机构、论文和档案中。
- 目前没有中立、完整、带来源的全球参考库，GONPD 想成为它。
- 用户是口含烟/尼古丁产品研发员；读者是研发、行业、研究与监管人员。

## 三、技术栈与命令（HOW）

- **Next.js 16**（App Router）、React 19、TypeScript、Tailwind CSS 4、lucide-react。
- **静态导出**（`next.config.ts` 中 `output: "export"`）：无服务器、无数据库、无登录；数据全在 `src/data/`（TS/JSON）。
- 包管理：pnpm（CI 为 pnpm 10 + Node 22）。
- ⚠️ **这不是你熟悉的 Next.js。** 写任何 Next.js 代码前，先读 `node_modules/next/dist/docs/` 里的相关指南，注意弃用提示（`AGENTS.md` 要求）。

```bash
pnpm install --frozen-lockfile   # 不要改写 lockfile
pnpm dev                         # http://localhost:3000
pnpm typecheck
pnpm lint
pnpm build
node scripts/audit-catalog.cjs                 # 来源、ID、别名、图片、系列分组
node scripts/audit-country-classification.cjs  # 品牌国家聚合与亚洲记录
```

- `scripts/check-catalog-ui.cjs`：用 Playwright 检查运行中的静态预览，需设置 `CATALOG_PREVIEW_URL`（可选 `PLAYWRIGHT_MODULE`、`CHROMIUM_EXECUTABLE`）；它故意屏蔽外部图片以测试回退。
- 本机环境（Mac）：Node 26、pnpm 12（Homebrew），高于 CI（Node 22、pnpm 10）。装完任何工具后运行 `brew cleanup --prune=all -s` 清理缓存包。

## 四、目录结构

| 路径 | 内容 |
|---|---|
| `src/types/catalog.ts` | 数据模型：`Product`、`Brand`、`Manufacturer`、`Market`、`Source`、`Flavor`、`NicotineSpecification`；规格为按 `specifications.kind` 区分的联合类型（`pouch`/`film`/`gum`/`lozenge`/`tablet`/`candy`/`particulate`/`plug`/`tobacco`/`other`） |
| `src/data/products.ts` | 核心目录（最初记录） |
| `src/data/catalog-expansion.ts`、`catalog-supplement.ts`、`catalog-enrichment.ts`、`asian-products.ts`、`traditional-products.ts` | 后续研究批次 |
| `src/data/categories.ts`、`formats.ts`、`countries.ts`、`regions.ts` | 分类体系：6 类别、13 种物理形态（8 种在库 / 5 种预留）、国家注册表 |
| `src/data/product-image-manifest.json`、`product-images.ts` | 每个变体的图片证据 |
| `src/lib/` | 搜索筛选、产品系列、i18n、校验（`validateVerifiedProduct()`）、国家聚合 |
| `src/app/` | 路由：`/`、`/products`、`/products/[slug]`、`/products/template`（仅版式预览）、`/categories`、`/formats`、`/brands`、`/countries`、`/compare`、`/news`、`/about`；旧 `/markets` 用客户端重定向 |
| `scripts/` | 审计脚本；`scripts/research/` 存放带日期的研究笔记与基线（**每轮研究都要记录**） |
| `.github/workflows/deploy-pages.yml` | 推送 `main` 自动部署 GitHub Pages |

## 五、分类体系

- **产品类别（6）：** Nicotine Pouches（884）；Nicotine Films（49）；Nicotine Gum & Confectionery（26）；Nicotine Lozenges & Solid Formats（40，含 Perlz 口溶珠 7 款）；Oral Smokeless Tobacco（78，snus 为其子类）；Other Oral Nicotine Products（4，仅 Pixotine）。
- **物理形态（13，8 在库 / 5 预留）：** 在库：`Pouch`（930）、`Oral Film`（50）、`Lozenge`（28）、`Gum`（26）、`Bead / Pellet`（15）、`Tablet`（14）、`Loose Cut Tobacco`（11）、`Oral Stick`（7）；预留（0 记录）：`Hard Candy`、`Gummy`、`Granule`、`Powder`、`Compacted Block`。
- 类别与物理形态**相互独立**；每条记录只有一个主物理形态。形状、单位化（portion/loose）、使用方式（chew）、商业呈现与口味（mint）是各自独立字段，不是物理形态。
- 旧分类保留在 `originalCategories`、`legacyFormatDefinitions`；`categoryIdAliases` 把旧类别映射到新类别，旧 URL 重定向。**分类调整不得删除产品记录。**

## 六、数据规则（最重要）

1. **只收真实产品，且必须有来源。** 每条记录需要来源 URL、来源类型、访问日期、核实日期。没有来源就不建记录。不得虚构品牌、型号、规格、图片。
2. **来源优先级：** 品牌/厂商官网 → 监管机构与政府登记 → 科学论文 → 大型零售商。新闻和论坛只用于发现线索。
3. **绝不猜测或推断。** 未知值留空或隐藏；不得由类别或同系列产品推断强度、尼古丁来源、制造商、品牌国家、市场状态或监管信息。全站界面取消「待核实 / Pending verification」类核实状态标签与筛选表述（保留底层数据源字段与真实性要求：没有来源不得建记录、上市日期未确认不伪造前缀）。
4. **字段必须分开：** 类别 / 物理形态 / 口味；品牌国家 / 生产地 / 销售市场；生命周期 / 市场状态。市场状态按"产品—国家"配对逐一记录。"Not on market" 含未上市、已撤市和历史记录。
5. **变体：** 每种不同的口味、强度、尺寸、系列一条记录；多件装与包装图案变化不算新变体；曾用名作别名，不作重复记录。同名变体跨来源/国家合并为一条。
6. **图片：** 只展示与该确切变体匹配、且有 `imageSource` 的图片，否则用占位图。**绝不生成或虚构包装。** 图片区分为：匹配变体 / 包装参考 / 历史背景；参考图不证明剂量、包装数量或地区配方。
7. **替换而非堆积：** 删除文件、文件夹、数据**无需征得同意**；新内容明显更好就直接删旧的，并在总结里说明删了什么。若被删的产品/品牌页有公开 URL，尽量重定向到替代页。
8. **任何数据改动之后：** 跑两个审计脚本 + `pnpm typecheck` + `pnpm lint` + `pnpm build`，并在 `scripts/research/` 记录该轮研究。
9. 研究批次是"带日期的批次"，**不得声称全球或历史完整**。能访问到的列表、论文样品或监管提及只能证明"存在"，不能证明"现今合法在售"或"SKU 完整"。历史实验室数值不得抄进当前包装。

## 七、内容规则

- 中立、事实性语气，中英文一致。**不做健康声明，不说"比吸烟更安全"，无营销语言，无购买/联盟链接。**
- 所有面向用户的字符串必须同时有 `en` 和 `zh`。专有名词与通行技术缩写可保留原文。
- **全站界面严禁冗余解释说明**：不得在页面中堆砌元说明、流程解释或防御性免责文字（如“经检索已确认……后续逐条核验……不填充占位条目”“基于公开资料综合研判，不构成……”等）；零记录分类也应直接列在主表格内显示 `0`（不单设说明条或解释段）。仅保留用户要求的页脚网络图片版权声明、一个中国领土及 Natural Earth 地图简化边界声明，以及学术文献资助/COI 标签等客观事实标注。
- 修改站点界面或元数据时，保证语言切换仍保留当前页面与查询参数。

## 八、网站视觉风格与整体版式规范（防漂移基线）

任何界面改版或新增页面必须严格遵循以下已定版设计系统（定义见 `src/app/globals.css`、`src/app/page.tsx`、`src/components/layout/header.tsx`、`src/components/layout/footer.tsx`）：

1. **核心设计哲学：** **Apple 官网硬件画廊风 + 极简降噪 + 口含尼古丁品牌优先**。主体展示干净大图与核心单行参数，剥离累赘解释文案、AI 卡片堆叠感与冗余徽章；传统口含烟草与历史停售记录收束于靠后位置或独立档案区。
2. **色彩与字体系统（CSS 变量）：**
   - **浅色画廊主底**：`--bg: #ffffff`、`--surface: #f5f5f7`、`--surface-elevated: #fbfbfd`。
   - **深墨高对比展台（仅用于透明实拍抠图）**：`--surface-obsidian: #0a0b0a`、`--surface-obsidian-card: #151716`；禁止在深墨底直接放带白色方框背景的普通图。
   - **品牌科研深绿强调色**：`--accent: #135d43`、`--accent-hover: #0e4733`、`--accent-tint: #ebf5f1`、`--accent-line: #9bc0b0`。
   - **历史/档案辅助色**：`--historical-bg: #f6f4ee`、`--historical-ink: #645534`。
   - **字体与文字色阶**：`--font-inter` + `SF Pro Display` / `PingFang SC` / `Hiragino Sans GB` / `Microsoft YaHei`；主文字 `--ink: #1d1d1f`、`--ink-secondary: #515154`、`--ink-muted: #6e6e73`。所有数字、剂量与统计值统一加 `.tabular`（`tabular-nums`）。
   - **版心与圆角**：`--container: 1180px`（`padding-inline: clamp(1.25rem, 4vw, 2.75rem)`）；圆角 `--radius-sm: 10px`、`--radius-md: 16px`、`--radius-lg: 22px`（Promo 大卡片为 `24px`）。
3. **全局顶栏与页脚：**
   - **顶栏（`.site-header`）**：吸顶毛玻璃（`backdrop-filter: saturate(180%) blur(20px)`，`min-block-size: 3.375rem`）；左侧 `GONPD.` Logo 组合；中间严格精简为 **5 项导航**（`Brands` / `Categories` / `Countries` / `Updates` / `Products`，品牌与形态优先、产品库后置）；右侧为 `⌘K` 全局搜索（支持品牌直达与产品检索）+ `EN / 中文` 语言切换；移动端收束为抽屉菜单。
   - **页脚（`.site-footer`）**：3 栏链接（`Brands & Catalog` / `Taxonomy` / `Project`）+ 底部科研免责声明 + **网络图片版权声明**（「图片来自网络，仅用于研究展示，侵权必删。」 / `"Product images are sourced from the web for research display only and will be removed upon copyright request."`）+ 版本号。
4. **首页五段式固定版式（`src/app/page.tsx`，自上而下）：**
   - **Band 1 — 极简首屏 + 横向产品货架（`.apple-hero`）**：H1 主标题**中英文均不带句号**（`口含尼古丁 全球图鉴` / `Oral Nicotine`），单行数字副标题 + 胶囊搜索框 + `13` 品牌横向缩略图货架（`.apple-product-shelf`，`<=1080px` 转横向滑动）。
   - **Band 2 — 全球四大热门品牌 2-Up 旗舰陈列（`.apple-promo-grid`）**：桌面端 2×2 大圆角展区（`<=820px` 转单列），固定展示全球四大主流品牌 **ZYN**（深墨 `is-dark`）、**VELO**（浅灰 `is-light`）、**on!**（白框 `is-white-frame`）、**Rogue**（浅绿 `is-emerald-wash`）；仅保留品牌名、1 行参数（强度 · 款数 · 形态/已确认起源）、浏览链接与透明抠图大图（浅色卡用柔和 `drop-shadow`，不用 `mix-blend-mode`）。
   - **Band 3 — 精选口含尼古丁品牌（`.home-brands-band`）**：Apple 分段式 Tab（精选 / 经典 / 新兴与新形态 / 医药 NRT，无冗长计数堆砌），精简展示 `8` 款代表品牌卡片 + 右上角「全部品牌」入口。
   - **Band 4 — 深墨粘滞剂型对照展台（`.obsidian-stage-section`）**：`#0A0B0A` 全幅深墨底；移除装饰性小字说明；左侧 `.obsidian-sticky-col` 粘滞聚光框展示大图、4 项核心参数与档案/品牌按钮；右侧 `.obsidian-chapters-col` 为 **14 款全透明抠图标本**（两位补零编号 `01`–`14`），桌面端通过 `IntersectionObserver` 随滚动高亮切换并支持点击切换；`<=920px` 取消粘滞改为 2 列（`<=600px` 1 列）。
   - **Band 5 — 历史时间轴、未来研发趋势与全球覆盖（`.home-timeline-section` + `.home-trends-band` + `.home-coverage-band`）**：`2026–1822` **最新在左**横向滚动里程碑轨道（去除类别小标，带按钮与进度条）+ **未来研发趋势分析**（4 大技术方向，复用 `src/data/rd-trends.ts` 证据链接，不加免责说明）+ 全球品牌国家分布图与最新 3 条**产品发展方向**动态。（已移除原三栏素雅目录索引 `.apple-directory-band`。）
5. **内页排版、占位与图片动效规范：**
- **`/brands` 品牌总览**：单行统一工具栏（Apple 分段式「全部分类 / 经典品牌 / 新兴热门 / 医药相关 / 传统口含烟草」切换 + 内联搜索 + 剂型下拉）。
- **`/categories` 分类体系**：顶部统计（6 类 · 13 物理形态 · 1,081 款）+ 即时切换视图（全部总览 / 产品类别 / 物理形态）+ 3×2 类别卡片（含占比进度条）+ **13 种物理形态统一对齐账本表格**（含 5 种 0 记录形态直接列示为 `0 / 0.0%`，不单设预留说明条或解释文字）。
- **`/countries` 国家与法规专项**：全球 NGP 法规着色版图（绿=允许售卖/受规管、黄=受管控/路径受限、红=明令禁止、灰=暂未收录，点击查看详情并遵循**一个中国原则**：`TWN` 归并 `CHN` 统一归属标注，港澳台监管规定分列于中国条目；争议实体不单独标为独立国家，底部如实声明 Natural Earth 110m 简化边界局限）+ 区域分段筛选 + 国家卡片 + `#regulations` 法规专项。
- **`/news` 产品发展方向**：剔除全部监管与执法内容，专注口含 NGP 袋膜材质、生物陶瓷／燕麦基质、口溶珠／口融片／超薄口含膜、容器结构与产能演进（已更新至 2026-12），并设 `趋势研判 / 核心专利 (10) / 同行文献 (8) / 第三方评测 (7)` 四栏即时证据视图（显式标注独立学术与企业资助/COI 披露）。
   - **`/products` 目录与详情页**：全站下拉框统一采用 Apple 风格 `CustomSelect`（禁用原生系统弹窗）；**禁用全站线性平滑滚动**（`scroll-behavior: auto`），能通过切换面板解决的一律原地切换。详情页 `/products/[slug]`：标题右侧并置同口味规格切换 + 居中加粗聚焦分段 Tab 栏（`标称参数` → `实测参数`（暂示 `保密内容`）→ `结构与定位` → `文献参考`（按需）→ `市场与来源`），各板块使用清晰温和背景区分；`本站记录编号` 采用 `formatSiteRecordId()`，具备真实 `launchDate` 时加 `YYYYMMDD-` 前缀，无确切上市日期不伪造；物理形态工程示意采用双视图（俯视 + 侧视剖面）并标注公开参考尺寸；雷达图支持 6 维定量指标并显式列出缺录维度。
   - **缺图统一排版标牌（`.specimen-slate`）**：无精确变体图或仅参考图时渲染灰白径向渐变标牌（形态 + 剂量 + 「未收录图片」），严禁借用同系列照片。
   - **图片与动效准则**：外部产品图统一去水印去角标并压缩为 WebP 存入 `public/products/ext/`（最长边 ≤ 640px）本地托管，同时保留原 `imageUrl` / `pageUrl` 溯源；启用渐进式 `@view-transition { navigation: auto }`；禁用全局线性平滑滚动，所有过渡动画遵循 `prefers-reduced-motion: reduce` 降级。

## 九、Git 与发布权限

- **推送到 `main` 会自动上线**，所以：**推送 `main` 之前必须先问用户。**
- 无需询问、可直接做：本地改动、新建分支（`gemini/<主题>-<日期>`）、跑检查、预览、删旧文件。
- 推送前必须 `pnpm build` 与两个审计全部通过。
- 每次发布：更新 `package.json` 版本号及站点中显示版本的位置；README 的数字与功能要与实际一致。

## 十、会话流程

1. 读本文件与"当前状态"，拉取最新 `main`。
2. 与用户确认本次目标。
3. 在分支上工作，跑检查，本地预览。
4. 结束前更新 README、`scripts/research/` 和本文件"当前状态"，总结里说明删除了什么。

## 十一、已知研究边界（来自 `scripts/research/`）

- 当前基线为 **1,081 变体 / 72 品牌 / 637 系列**（含 `42` 条历史记录；V3.6.0 已清理 2019 孟买采样 39 品牌 / 40 行，仅保留 `HUABAO` 品牌档案）。
- 配图状态：**1,018** 款精确变体匹配（全库 `public/products/ext/` 共 921 张本地压缩 WebP 配合原有本地资源，0 外链渲染）、**63** 款诚实缺图占位（含 `21` 条参考图证据；`601/637` 个系列有图）。
- 默认目录按系列/口味聚合强度与包装规格，支持 `Flavor family`、数字 `Strength tier`、`Pouch size`、`Moisture` 筛选与按 `mg/unit` 升降序排序（缺少单份毫克的散装或仅标 `mg/g` 条目排序时后置，不估算换算）；Mini/Mega/技术、形态、历史身份独立成卡；`display=variants` 切回逐条，`imageStatus=missing` 筛选待补图规格；数值强度为精确匹配。
- 导航与主筛选按**品牌国家**（`/countries`，查询参数 `brandCountry`）：已确认 **10 个**品牌国家（China、Denmark、Japan、Poland、Russia、Saudi Arabia、South Korea、Sweden、United Kingdom、United States），另有 **23 个**品牌归属未确认；俄罗斯同时归入亚洲与欧洲区域筛选但全球只计一次。
- 数值字段真实缺口（1,081 款）：`923` 条缺 `unitWeightMg` / `netWeightG`（含 `VELO MAX`），`871` 条缺 `nicotinePerGram`，`377` 条缺 `totalNicotine`，`1,081` 条暂无确切逐 SKU `launchDate`，`0` 条多视角实拍图（仅预留 `galleryImages` 接口）。
- 关键合规边界：FDA 对 Copenhagen 的既有市场依据与 MRTP 授权不同；ZYN 的 20 款 MRTP 与 11 款 ZYN ULTRA PMTA 适用范围不同；Velo Mini 24 款 PMTA 仅覆盖 Modoral Brands 列名 4 mg 规格；Camel Mint 监管决定不推及 Fresh/Mellow；LOOP Cassis Bliss Strong 为 Blackcurrant Strong 别名；区域配方（如 VELO 英/美/巴基斯坦）保持独立。
- 研究记录见 `scripts/research/`；月度/新闻调研只按一手来源记录，不推断未载明规格。

## 十二、路线图（与用户一起调整）

- [x] V2.0–V3.3.1 架构演进与数据扩充：完成 Apple 画廊极简风格与 6 段式首页改版、96 品牌 / 1,034 变体库整合、全库图片本地化 WebP 压缩（`public/products/ext/`）及页脚版权声明
- [x] V3.3.2 规则体系精简与 2026 Q4 最新监管/新闻动态同步（清理旧版 `CLAUDE.md`/`DESIGN.md`/`PRODUCT.md`/`.impeccable/`，同步英国、FDA 与欧盟最新官方动态）
- [x] V3.4.0 口含 NGP 多形态扩库与筛选/参数体系升级（新增 `87` SKU / `15` 品牌、`132` 张本地 WebP 图片、目录风味/强度/袋型/湿度筛选排序、`brandScale` 字段及 `/formats` 中立参数与感官参考指南）
- [ ] 为仍缺图的 63 个变体补全可信包装照片（当前 `601/637` 个系列已配图）
- [ ] 为仍缺单份/整包净重的 923 个变体补充一手包装数值（先确认厂商标称再入库）
- [ ] 确认其余 23 个归属未确认的品牌国家
- [ ] 按地区和形态扩充覆盖，缺口记录在 `scripts/research/`
- [ ] 评估成人提示/年龄门槛交互（当前仅页脚声明）
- [ ] 内容流程稳定后评估数据库迁移

## 当前状态

- **2026-12-25（V3.10.0 精简修订：移除首页三栏目录、合并 13 种形态至统一表格、全站去解释说明，分支 `gemini/v310-trends-taxonomy-2026-12-25`）：** 应评审意见移除首页原 Band 5 `.apple-directory-band`（首页更新为五段式）；`/categories` 移除独立预留说明条及副标题解释，将 5 种 0 记录物理形态直接并入上方统一账本表格（并补上 `1,081` 千分位逗号）；全站清除同类元解释与免责说明（首页/动态页趋势研判说明、`/formats` 副标题说明、专利表注释、`HomeCoverageMap` 操作提示、详情页圆点说明与无实验数据长句说明），同步写入 `Gemini.md` 内容与版式规范；同时修复中文模式下 `/news/` 页面 `<title>` 同步。
- **2026-12-25（V3.10.0 未来研发趋势、分类体系重排核对、剂量标签澄清与专利/文献/评测补源，分支 `gemini/v310-trends-taxonomy-2026-12-25`）：** 首页在「全球分布与近期动态」前新增「未来研发趋势分析」板块（4 大技术方向复用 `src/data/rd-trends.ts` 证据链接）；重构 `/categories` 为即时视图切换（全部总览 / 产品类别 / 物理形态）、3×2 类别占比卡片、8 种在库形态对齐账本表格及 5 种 0 记录预留形态真实实例栏；经三路 Swarm 核对修正 `Perlz` 7 款口溶珠从 `other-oral-nicotine` 迁入 `nicotine-lozenges-solids`（现 `40` / `4`）并为 `oral-smokeless-tobacco.typicalFormats` 补入 `bead-pellet`；全站澄清「单袋/单份尼古丁、尼古丁浓度、单袋/单份净重（含基质）、整罐/整包尼古丁总量」表述，修复 `catalog.ts` 76 条重复重量行与 `PhysicalFormSchematic` 对 ZYN `28 × 14 × 4.5 mm` 实录尺寸的解析回退；`/news` 增设 `趋势研判 / 核心专利 (10) / 同行文献 (8) / 第三方评测 (7)` 四栏即时证据视图（文献逐篇披露独立学术与企业 COI/资助，排除了预印本 `PMID 42800921` 并纠偏 3 项专利申请人归属错误）；详情见 `scripts/research/v310-taxonomy-patents-literature-2026-12-25.md`，版本号升至 `3.10.0`。
- **2026-12-25（V3.9.0 全球法规版图、聚焦 Tab 详情页、CustomSelect 与去「待核实」，分支 `gemini/product-detail-v38-2026-12-25`）：** 完整响应 12 项批注：全站移除「待核实 / Pending verification」UI 状态与筛选表述（保留底层真实性规则）；新建 `src/components/ui/custom-select.tsx` 替换全站 7 处原生 `<select>`；全局关闭线性平滑滚动（`scroll-behavior: auto`）；`/products/[slug]` 改为标题右侧并置规格切换、支持 `galleryImages` 多视角预留与紧凑速览补齐右栏空白、居中加粗聚焦分段 Tab 栏即时切换面板（新增「实测参数」显示「保密内容」，各板块区分柔和背景底色）、`本站记录编号` 支持 `YYYYMMDD-` 上市日期前缀（全库 1,081 款当前均无确切逐 SKU 上市日期，不伪造）、双视图袋装工程蓝图叠加公开参考长宽高尺寸、雷达图扩展至 6 维并标注缺录维度；`/countries` 升级全球 60 国 NGP 法规着色版图（绿/黄/红/灰 + 可筛选图例 + 点击详情，遵循一个中国原则归并 `TWN→CHN` 并说明 Natural Earth 110m 边界局限，补入 STMA 2026 年第 1 号公告及香港/台湾地区规定）；`/news` 新增 6 条 2026 产品与工艺动态（KT&G×LOOP、VELO WRKS 双仓罐、ZYN BEYOND、PMI 奥罗拉工厂、Al Fakher、VELO Shift）；详情见 `scripts/research/v390-global-map-tabs-and-polish-2026-12-25.md`，版本号升至 `3.9.0`。
- **2026-12-25（V3.8.0 产品详情页版式重构与三层证据隔离，分支 `gemini/product-detail-v38-2026-12-25`）：** 推倒重构 `/products/[slug]` 消除套框堆砌、不均留白与测试数据归属混淆：均衡 1:1 双栏首屏（移除眉标、浮动 ID 与胶囊堆砌，改用上下细线 4 项核心指标 + 同口味规格切换）、新增粘滞章节导航 `.pd-toc`、`#specs` 标称参数置顶（4 组 Apple Tech Specs 横向分组 + `Record ID` 全宽行 + 无嵌套框行内计量核验条）、`#atlas` 固定等高 `.pd-visual-well`（`248px`）+ 通用 `pH` 解离计算器默认折叠；`#studies` 严格区分翠绿「本品实测」（仅 3 款 `historicalMeasurements`）与暖石「非本品 · 文献参考」（顶置当前查看 vs 受测样本对照条、标注 `Volt`/`Dryft` 库外样本、修复 `pKa = 8.02` 一致性），无实测数据产品隐藏 `#studies`；详情见 `scripts/research/v380-product-detail-redesign-2026-12-25.md`，版本号升至 `3.8.0`（待用户确认后合并推送 `main`）。
- **2026-12-22（V3.7.0 品牌页粘滞侧栏与产品工程图谱重构）：** 重构 `/brands/[slug]` 为 Apple Store 式左侧粘滞筛选栏（实时口味搜索、风味大类、系列、剂型、强度分级、仅看实拍、支持 `?flavor=` 直达）+ 右侧无套框 `ProductFamilyCard` 网格（维持同口味 mg 聚合不变，移动端自动折叠）；彻底落实 `/products/[slug]` 测试数据严格隔离——仅对有实测文献的品牌（`Zyn`/`on!`/`Rogue`/`Velo`/`Volt`/`Dryft`/`Loop` 或含 `historicalMeasurements` 单品）将真实实验区前置展示，`PMC13454924` 感官评价图仅限 `ZYN` 展示，无实测产品不再借用任何他牌曲线；全站产品统一上线五大真实参数衍生视觉模块（定制物理形态剖面示意 SVG、5 维品类百分位雷达图、单份质量/整包计量核验条、同口味强度阶梯 + 品牌风味分布双向联动、明确标注非本品实测的 `25°C/37°C` 交互式 Henderson–Hasselbalch 解离工具）；详情见 `scripts/research/v370-brand-sidebar-and-engineering-atlas-2026-12-22.md`，版本号升至 `3.7.0`。
- **2026-12-22（V3.6.0 孟买记录清理、五类统一、AI 趋势与论文风详情页）：** 删除 2019 孟买监测采样数据集（`39` 品牌 / `40` 产品行，总库现为 `72` 品牌 / `1,081` 变体 / `637` 系列，匹配实拍率提升至 `94.2%`，保留印度法规条目）；全站品牌分组统一为「全部分类 / 经典品牌 / 新兴热门 / 医药相关 / 传统口含烟草」（取消单独“停售/历史档案” Tab，单品详情保留真实生命周期字段）；`/countries` 更名为「国家与政策」；`/news` 新增标注 AI 综合研判说明的「AI 研发趋势分析」；重构 `/products/[slug]` 为科研论文风（定量指标条、表 1 标称参数、图 1 同类剂量分布、图 2 `PMC12864968` 一级溶出动力学曲线、图 3 Henderson–Hasselbalch pH–游离态曲线与实测散点、表 2 理化对照与图 4 `PMC13454924` 感官评价），严格区分同品牌文献参考与单品实测；详情见 `scripts/research/v360-monograph-and-taxonomy-2026-12-22.md`，版本号升至 `3.6.0`。
- **2026-12-22（V3.5.0 信息架构、UI 降噪与法规/动态拆分）：** 顶栏与首页索引调整为**品牌与形态优先、产品库后置**（`Brands / Categories / Countries / Updates / Products`）；清除全站 AI 感小字眉标与类别角标（含深墨展台计数标、时间轴分类标、`NewsGrid` 全大写标签与 `/news` 副标题）；首页 Band 3 精简为 `8` 张卡片的经典/新兴/新形态分段 Tab 展区，Band 6 时间轴改为 **`2026–1822` 最新在左**；重构 `/brands` 为单行统一分段栏 + 内联搜索/下拉，并将孟买 2019 采样索引改造为可折叠 Apple 档案表格；新增 `src/data/country-regulations.ts`，在 `/countries` 与 `/countries/[slug]` 建设 **NGP 法规专项**（覆盖 11 国 + 欧盟税收共识）并接收自 `/news` 迁出的全部 9 条监管动态；`/news` 专注产品发展方向（`on! PLUS`、`ZYN Melts`、`KLAR SERATEK®`、`PERLZ`、`ZAR AirPouch`、`NOAT`、`Nic Nac`、`VELO Plus`）；详情见 `scripts/research/v350-redesign-and-regulations-2026-12-22.md`，版本号升至 `3.5.0`。
- **2026-12-22（V3.4.0 NGP 扩库与目录筛选升级）：** 严格按口含 NGP 边界（排除吸入类与 0 mg，跳过 Cloudflare 429 的 `zpixtoothpicks.com`）新增 **87** 条实查变体与 **15** 个品牌（Perlz 7 mm 口溶珠、Nic Nac 合成游离态含片、ZYN Melts 口融片、Rogue 4 mg 口香糖，以及 DZRT、KLAR SERATEK® 生物陶瓷、NOAT 燕麦基质、Übbs、FUMi、KUMA、RUSH、SLAY.、NEAFS、ZEUS、Stockholm White、Royal White、Buff 1Up）；回填 **47** 款缺图产品（Lucy 11/11、VELO UK/US/PK 等）并本地化压制 **132** 张 640px WebP 存入 `public/products/ext/`（全库共 `921` 张）；一手条款核定 Saudi Arabia 等 **11** 个品牌国家（新增沙特、`United Kingdom` 首入现行品牌，另有 9 个原有未定品牌获确认）；保持 Apple 画廊视觉零漂移前提下，升级 `/products` 风味大类/数字强度分段/袋型/湿度筛选与毫克数值排序、卡片单行精简参数、`brandScale` 标尺及 `/formats` 中立参数与感官参考指南；详情见 `scripts/research/ngp-expansion-2026-12-22.md`，版本号升至 `3.4.0`。
- **2026-12-14（V3.3.2 规则清理与新闻同步）：** 删除已过时的冗余文件 `CLAUDE.md`、`DESIGN.md`、`PRODUCT.md` 与 `.impeccable/`，优化精简 `Gemini.md`（正式固化设计系统与版式规范并消除过时统计冲突）；搜索核验 2026 年 10–12 月官方监管动态，更新 `src/data/home-updates.ts`、`src/app/news/news-page-client.tsx` 并记录 `scripts/research/news-sync-2026-12-14.md`，版本号升级至 `3.3.2`。
- **2026-11-30（本地化图片与 V3.3.1）：** 将全库外链图片去水印角标并压缩为 789 张 WebP 存入 `public/products/ext/`（全站 907 张展示图片 100% 本地托管，保留原来源 URL），页脚增加「图片来自网络，仅用于研究展示，侵权必删。」中英文声明；同步完成 V3.3.1 首页无句号主标题、四大热门品牌展区与 14 项深墨粘滞展台升级，均已合并推送 `main`（`efbb2d9`）。
