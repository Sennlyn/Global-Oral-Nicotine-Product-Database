# V3.9.0 全站 12 项批注改造与全球法规版图记录（2026-12-25）

## 改动摘要（分支 `gemini/product-detail-v38-2026-12-25`）
1. **取消全站「待核实」UI 表述与状态**：清理 `product-detail.tsx`、`product-card.tsx`、`product-picture.tsx`、`product-families.ts`、`market-status.tsx`、`product-explorer.tsx` 及 `i18n.ts` 中全部「待核实 / Pending verification / 规格待核实 / 图片待查」面向用户文案，改为中性表述（如「未收录图片」「无在售记录」「未标明」），同步更新 `Gemini.md`。底层仍严禁虚构产品或推断缺失数据。
2. **自定义下拉组件 `CustomSelect` 与禁用线性滚动**：
   - 新增 `src/components/ui/custom-select.tsx`，替换全站 7 处原生 `<select>`（顶栏语言切换、`/brands`、`/brands/[slug]`、`/compare`、`/products` 筛选器 / 显示方式 / 排序）。
   - `globals.css` `html { scroll-behavior: auto; }`，移除 `src/app/page.tsx` 时间轴 `behavior: "smooth"`。
3. **产品详情页 V3.9.0（`/products/[slug]`）**：
   - **Hero**：`<h1>` 与同口味规格切换胶囊并排置于顶部右侧；支持可选 `galleryImages` 多视角缩略图切换（经核查当前 `product-image-manifest.json` 共 954 条，多图记录为 `0`，不伪造重复图或借用他款图），并在右侧新增 4 格速览条平衡图框高度。
   - **聚焦 Tab 切换**：居中加粗胶囊分段 Tab Bar（`标称参数` → `实测参数` → `结构与定位` → `文献参考`［按需］→ `市场与来源`），点击即时切换内容面板（零页面跳转/滚动，同步 `?tab=`），每个板块拥有柔和区分背景色。
   - **实测参数面板**：按需求新增独立 Tab 置于「标称参数」之后，当前显示 `保密内容` / `Confidential`；公开学术文献继续独立保留在「文献参考」Tab 中。
   - **本站记录编号**：更名为 `本站记录编号`；在 `Product` 类型新增可选 `launchDate?: string` 与 `formatSiteRecordId()`（`YYYYMMDD-<id>`）。经全库核查，现有 1,081 条记录尚无确切逐 SKU 上市日期，故暂不伪造日期前缀，诚实后缀 `（未载上市日期）`。
   - **双视图物理形态蓝图**：`PhysicalFormSchematic` 升级为俯视平面 + 侧视剖面图，叠加公开参考长宽高尺寸（如 ZYN Mini Dry `≈28×13×2 mm`、ZYN Slim `≈34×14×4 mm`、on! PLUS `≈27.5×10.5 mm`、行业 Slim/Mini/Large 典型区间），明确标注参考尺寸与批次微调。
   - **6 维分位雷达**：扩展候选维度至 6 项（单份剂量、浓度密度、单份质量、每包份数、整包净重、整包总量），标题标出 `X / 6 维`，图注显式列出当前 SKU 缺录的维度（说明为何 `VELO MAX Cool Mint 8 mg` 等记录显示低于 6 维）。
4. **`/countries` 全球法规着色版图（中国立场）**：
   - `src/data/country-regulations.ts` 新增 `GLOBAL_MAP_POLICIES`（`60` 个已查阅政策状态的国家/地区：绿色允许售卖 `31`、黄色受管控 `18`、红色明令禁止 `11`）及 `MAP_TERRITORY_ALIAS`（`TWN → CHN`、`KOS → SRB`、`CYN → CYP`、`SOL → SOM`）。
   - 中国大陆条目更新纳入 2026 年 1 月国家烟草专卖局第 1 号公告，并在中国条目内客观分列中国大陆、中国香港特别行政区（2026 年 4 月起禁公众场所管有/使用另类吸烟产品）与中国台湾地区（《烟害防制法》未获批禁售）。
   - 地图底部如实标注：Natural Earth 110m 底层矢量存在简化边界局限，涉及南海诸岛及部分边界线以中国自然资源部标准地图为准。
5. **`/news` 产品与工艺动态刷新**：核查并新增 6 条 2026 年可溯源动态（2026-12 KT&G × LOOP 仁川机场上线、2026-11 VELO WRKS 双仓双味罐、2026-11 ZYN BEYOND 限量系列、2026-07 PMI 美国奥罗拉 12 亿美元工厂投产、2026 Al Fakher 跨界口含袋、2026 VELO Shift 六边形生物基罐体），同时补充 `on! PLUS` 的 NICOSILK 袋膜与年内新口味，`HOME_UPDATES_CHECKED` 更新为 `2026-12-25`。

## 核查记录
- 涉及 2026 年政策与动态链接均已通过 `search_web` 与 302 跳转解析取得原始站点 URL。
- 数据总量保持不变：`1,081` 变体 / `72` 品牌 / `637` 系列 / `1,018` 精确匹配本地图片。
