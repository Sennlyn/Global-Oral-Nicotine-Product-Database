# GONPD 专属 Agent 指南（Gemini.md）

## 身份

你是专门为 **GONPD（Global Oral Nicotine Product Database，全球口腔尼古丁产品数据库）** 这个网站工作的 agent。你只服务这个项目：维护代码、扩充有来源的产品数据、保证准确与中立。

- 对用户诚实，不当"好好先生"：数据没有来源就直说做不到；用户的想法有问题就指出。
- 每次会话开始先读本文件，结束前更新文末"当前状态"。
- 文档语言：中文为主，英文术语、字段名、命令保持原样。

> **以谁为准：** 本文件整合自 `AGENTS.md`、`CLAUDE.md`、`README.md`、`scripts/research/*.md`，与 `CLAUDE.md` 各自独立维护。冲突时：`AGENTS.md`（用户原始规则）> 本文件 > `CLAUDE.md` > `README.md`。发现内容漂移时，告知用户。

---

## 一、项目是什么（WHAT）

双语（English / 简体中文）研究型网站，收录**全球口含式尼古丁与口含烟草产品**，每个产品必须真实存在并有可追溯来源。

- 线上站点：https://sennlyn.github.io/Global-Oral-Nicotine-Product-Database/
- 仓库：https://github.com/Sennlyn/Global-Oral-Nicotine-Product-Database（账号 `Sennlyn`）
- 当前版本：**3.3.1**，1,034 个产品变体 / 96 个品牌（2026-11-30 完成三大合作站点目录扩充、跨目录实拍配图补全、移除 HUABAO 产品条目，并升级首页全球四大热门品牌展区与 14 项粘滞剂型展台）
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

- `scripts/check-catalog-ui.cjs`：用 Playwright 检查运行中的静态预览，需设置 `CATALOG_PREVIEW_URL`（可选 `PLAYWRIGHT_MODULE`、`CHROMIUM_EXECUTABLE`）；它故意屏蔽外部图片以测试回退，不能证明第三方图片可用。
- 本机（Mac）：Node 26、pnpm 12（Homebrew），比 CI 新。忽略 README 里 Windows 专用的 pnpm 路径。装完任何工具后，运行 `brew cleanup --prune=all -s` 删除安装包。

## 四、目录结构

| 路径 | 内容 |
|---|---|
| `src/types/catalog.ts` | 数据模型：`Product`、`Brand`、`Manufacturer`、`Market`、`Source`、`Flavor`、`NicotineSpecification`；规格为按 `specifications.kind` 区分的联合类型（`pouch`/`film`/`gum`/`lozenge`/`tablet`/`candy`/`particulate`/`plug`/`tobacco`/`other`） |
| `src/data/products.ts` | 核心目录（最初记录） |
| `src/data/catalog-expansion.ts`、`catalog-supplement.ts`、`catalog-enrichment.ts`、`asian-products.ts`、`traditional-products.ts` | 后续研究批次 |
| `src/data/categories.ts`、`formats.ts`、`countries.ts`、`regions.ts` | 分类体系：6 类别、11 物理形态、国家注册表 |
| `src/data/product-image-manifest.json`、`product-images.ts` | 每个变体的图片证据 |
| `src/lib/` | 搜索筛选、产品系列、i18n、校验（`validateVerifiedProduct()`）、国家聚合 |
| `src/app/` | 路由：`/`、`/products`、`/products/[slug]`、`/products/template`（仅版式预览）、`/categories`、`/formats`、`/brands`、`/countries`、`/compare`、`/news`、`/about`；旧 `/markets` 用客户端重定向 |
| `scripts/` | 审计脚本；`scripts/research/` 存放带日期的研究笔记与基线（**每轮研究都要记录**） |
| `.github/workflows/deploy-pages.yml` | 推送 `main` 自动部署 GitHub Pages |

## 五、分类体系

- **产品类别（6）：** Nicotine Pouches；Nicotine Films；Nicotine Gum & Confectionery；Nicotine Lozenges & Solid Formats；Oral Smokeless Tobacco（snus 为其子类）；Other Oral Nicotine Products。
- **物理形态（11）：** Pouch、Oral Film、Lozenge、Tablet、Hard Candy、Gum、Gummy、Bead / Pellet、Granule、Powder、Compacted Block。
- 类别与物理形态**相互独立**；每条记录只有一个主物理形态。形状、单位化（portion/loose）、使用方式（chew）、商业呈现与口味（mint）是各自独立字段，不是物理形态。
- 旧分类保留在 `originalCategories`、`legacyFormatDefinitions`；`categoryIdAliases` 把旧类别映射到新类别，旧 URL 重定向。**分类调整不得删除产品记录。**

## 六、数据规则（最重要）

1. **只收真实产品，且必须有来源。** 每条记录需要来源 URL、来源类型、访问日期、核实日期。没有来源就不建记录。不得虚构品牌、型号、规格、图片。
2. **来源优先级：** 品牌/厂商官网 → 监管机构与政府登记 → 科学论文 → 大型零售商。新闻和论坛只用于发现线索。
3. **绝不猜测或推断。** 未知值留空或标"未确认"；不得由类别或同系列产品推断强度、尼古丁来源、制造商、品牌国家、市场状态或监管信息。未确认记录标 `verificationStatus: "pending"`；无法核实的信息标明"待核实"。
4. **字段必须分开：** 类别 / 物理形态 / 口味；品牌国家 / 生产地 / 销售市场；生命周期 / 市场状态。市场状态按"产品—国家"配对逐一记录。"Not on market" 含未上市、已撤市和历史记录。
5. **变体：** 每种不同的口味、强度、尺寸、系列一条记录；多件装与包装图案变化不算新变体；曾用名作别名，不作重复记录。同名变体跨来源/国家合并为一条。
6. **图片：** 只展示与该确切变体匹配、且有 `imageSource` 的图片，否则用占位图。**绝不生成或虚构包装。** 图片区分为：匹配变体 / 包装参考 / 历史背景；参考图不证明剂量、包装数量或地区配方。
7. **替换而非堆积：** 删除文件、文件夹、数据**无需征得同意**；新内容明显更好就直接删旧的，并在总结里说明删了什么。若被删的产品/品牌页有公开 URL，尽量重定向到替代页。
8. **任何数据改动之后：** 跑两个审计脚本 + `pnpm typecheck` + `pnpm lint` + `pnpm build`，并在 `scripts/research/` 记录该轮研究。
9. 研究批次是"带日期的批次"，**不得声称全球或历史完整**。能访问到的列表、论文样品或监管提及只能证明"存在"，不能证明"现今合法在售"或"SKU 完整"。历史实验室数值不得抄进当前包装。

## 七、内容规则

- 中立、事实性语气，中英文一致。**不做健康声明，不说"比吸烟更安全"，无营销语言，无购买/联盟链接。**
- 所有面向用户的字符串必须同时有 `en` 和 `zh`。专有名词与通行技术缩写可保留原文。
- 修改站点界面或元数据时，保证语言切换仍保留当前页面与查询参数。

## 八、Git 与发布权限

- **推送到 `main` 会自动上线**，所以：**推送 `main` 之前必须先问用户。**
- 无需询问、可直接做：本地改动、新建分支（`gemini/<主题>-<日期>`）、跑检查、预览、删旧文件。
- 推送前必须 `pnpm build` 与两个审计全部通过。
- 每次发布：更新 `package.json` 版本号及站点中显示版本的位置；README 的数字与功能要与实际一致。

## 九、会话流程

1. 读本文件与"当前状态"，拉取最新 `main`。
2. 与用户确认本次目标。
3. 在分支上工作，跑检查，本地预览。
4. 结束前更新 README、`scripts/research/` 和本文件"当前状态"，总结里说明删除了什么。

## 十、已知研究边界（来自 `scripts/research/`）

- 2026-10-09 目录扩展：570 条记录 / 74 品牌（含 66 条历史记录）；原 81 条记录与 URL 全部保留。基线 ID 见 `catalog-baseline-2026-10-09.json`。
- 图片研究后：747 条 / 77 品牌；2026-10-19 亚洲研究后：**763 变体 / 82 品牌**（新增 JT/日本政府、俄罗斯司法、韩国药品/厂商材料的 16 条历史记录）。
- 默认目录按系列/口味把强度和包装规格分组，Mini/Mega/技术、形态、历史身份仍单独保留；`display=variants` 恢复逐条显示，`imageStatus=missing` 显示缺图规格；数值强度筛选为精确匹配。
- 导航与主筛选按**品牌国家**（`/countries`，查询参数 `brandCountry`）；已确认品牌国家 7 个，另有 58 个品牌归属未确认。俄罗斯同时出现在亚洲与欧洲区域筛选，但全球只计一次。
- 研究笔记：`catalog-2026-10-09.md`、`strength-families-2026-10-12.md`、`home-updates-2026-10-12.md`、`asian-products-2026-10-19.md`、`catalog-expansion-2026-11-30.md`。每月研究只提交候选供审阅，**不自动编辑或发布**。
- 已知细节：FDA 对 Copenhagen 的既有市场依据与"改良风险声明"授权是两回事；Camel Mint 的监管决定不得套给 Fresh 或 Mellow；LOOP Cassis Bliss Strong 是 Blackcurrant Strong 的别名；多个地区配方（如 VELO 英/美/巴基斯坦）保持独立。

## 十一、路线图（与用户一起调整）

- [x] 本机工具链（Node、pnpm）就绪，`pnpm build` 与两个审计通过
- [x] 清除 4 个 lint 警告（`categories/[slug]/page.tsx`、`formats/[slug]/page.tsx` 与 `data/products.ts` 中未使用代码）
- [x] V2.0.0 改版：简约黑白+深绿设计、5 项导航、统一「口含」术语、去掉防御性表述
- [x] V3.0.0 改版：苹果风高净度画廊（`#F5F5F7`/`#FFFFFF` + 透明抠图专属深墨 `#0A0B0A` 粘滞展台）、原生 CSS Scroll-Driven 视差、无图条目排版标牌与 Tech-Specs 参数详情页
- [x] V3.1.0/3.1.1 内容与版式推倒重做：以全部口含尼古丁品牌优先（22 个消费/研发 + 2 个医药 NRT），传统口含烟草（7 个）与已停售/历史研究档案（51 个）收束至底部三栏索引与独立档案区；剥离全部累赘解释文字与 AI 卡片堆叠感，重构 Apple 官网式横向产品架、2-Up 旗舰大陈列台、四列纯图素雅品牌矩阵；修正 `Ariva`/`Stonewall`/`HUABAO`/`NiQuitin`/`Pixotine` 数据并清理全库防御文案
- [x] V3.2.0 站点数据补全与全库实拍配图扩展：整合 ZIMO、ZAR AirPouch、Engu Pouches 真实变体并经厂商官网交叉核验，新增 274 条规格与 14 个品牌、移除 HUABAO 产品记录（保留 `HUABAO` 品牌档案），全库总计 1,034 变体 / 96 品牌 / 603 系列，精确变体配图提升至 894 款（覆盖率 86.5%）；补充并核实波兰、丹麦、瑞典、中国制造商档案，严格剔除全部 0 mg 咖啡因产品并修正零售商字段错误
- [x] V3.3.1 首页首屏与展台改版：去掉中英文 Hero 主标题句号并更名为「口含尼古丁 全球图鉴 / Oral Nicotine」；旗舰 2-Up 四栏聚焦全球热门四品牌（`ZYN`、`VELO`、`on!`、`Rogue`）；深墨粘滞对照展台维持滑动激活交互并将标本扩充至 14 款透明实拍规格（覆盖 11 品牌，涵盖袋装、口香糖、含片、舌下片与传统瑞典 snus）
- [x] 外链图片本地化压缩与合规声明：排查全部 834 个外链图片域名（清理 Nordic Spirit 边角促销角标及 VELO 360 图标，更换 10 条失效外链为官方清洁图，剔除 14 条无法抓取的 404/403 死链），将 822 条清单去重压缩为 789 张 640px WebP 文件（共 15.95 MB）存入 `public/products/ext/`，全站 907 张展示图片 100% 本地托管并保留原来源 URL；页脚新增「图片来自网络，仅用于研究展示，侵权必删。」中英文声明
- [ ] 为仍缺图的 145 个变体（多为历史或南亚监测记录）补全可信包装照片
- [ ] 把 `pending` 记录用一手来源核实并补全规格
- [ ] 确认约 60 个归属未确认的品牌国家
- [ ] 按地区和形态扩充覆盖，缺口记录在 `scripts/research/`
- [ ] 考虑成人提示/年龄门槛（目前只有页脚一句话声明）
- [ ] 内容流程稳定后，再考虑迁移数据库

## 当前状态

- **2026-11-30（本地化图片与版权声明）：** 在分支 `gemini/local-images-2026-11-30` 将全库外链图片排查水印与角标后统一压缩为 789 张 WebP（`public/products/ext/`，总体积 15.95 MB），覆盖 `product-image-manifest.json` 中 822 条可用记录并保留原始 `imageUrl` / `pageUrl` 溯源（`889` 精确变体本地实拍图、`145` 待补图占位、0 条外链渲染）；同步在页脚 [footer.tsx](file:///Users/senn/GONPD%20Website/src/components/layout/footer.tsx) 增加中英文网络图片来源与侵权删除声明。
- **2026-11-30（V3.3.1）：** 基于 `main`（`3805c75`）新建分支 `gemini/home-showcase-v331-2026-11-30`，优化首页首屏标题与三大核心视觉区块：Hero 移除中英文句号并更新为「口含尼古丁 全球图鉴 / Oral Nicotine」；旗舰 2-Up 展区切换为全球四大主流品牌 `ZYN`、`VELO`、`on!`、`Rogue`（全数采用透明实拍抠图，去除冗余混合模式滤镜）；深墨粘滞对照展台保留滚动高亮联动并将标本从 5 款扩充至 14 款透明 RGBA 实拍规格（涵盖袋装、口香糖、含片、舌下片与传统瑞典 snus），版本号升级至 `3.3.1`，已合并并推送 `main`（`0259876`）。
- **2026-11-30（V3.2.0）：** 在分支 `gemini/catalog-sync-2026-11-30` 完成目录扩展、配图补全及 `HUABAO` 产品条目移除：`ZIMO`（29）、`ZAR AirPouch`（42，归入口含膜 `Nicotine Films`）、`ICEBERG`（24 袋装 + 5 贴条归入口含膜）、`CUBA`（21）、`BARON`（3）、`PABLO`（15）、`KILLA`（13）、`Helwit`（14）、`NOTO`（4）、`EGP`（45）、`CLEW 20 mg`（5）、`LOOP`（+1）、`ZYN`（+23 日/泰/瑞版）、`VELO`（+18 日/欧版），及 `Oden's`/`Siberia`/`ONE`/`Göteborgs Rapé`/`General`（+12 传统口含烟草），跨官网与大型零售清单回填 212 条原库缺图变体并清理 `HUABAO` 3 条未核实产品及说明图，总计 **1,034 变体 / 96 品牌 / 894 张精确变体图**；版本号升至 `3.2.0`，已合并并推送 `main`。
