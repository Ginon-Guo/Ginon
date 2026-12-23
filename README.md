# Ginon

Ginon 是个人统一门户。原先承担主站角色的 Blog 归入子站，门户首页负责对外介绍 Ginon，并成为各个独立站点的入口。

- **门户域名**：`https://ginonhub.com`，已绑定 Vercel
- **子站域名**：均为 `ginonhub.com` 子域名，天然构成站群

## 门户构想

首页围绕创作、思考与技术探索建立统一的视觉表达。访客先了解 Ginon，再进入各子站。Ginon 的真实坐标是 AI、金融与前沿部署（FDE）：关注 AI 产业与变现、A 股/美股/加密市场，并把 Agent 落地到真实业务场景。门户文案应让访客一眼知道 Ginon 是谁、正在做什么。

## 站点矩阵

| 子站 | 域名 | 定位 | 内容 |
|---|---|---|---|
| Ginon Blog | blog.ginonhub.com | 核心子站 · 内容创作 | 文章、随笔与研究记录，AI / 金融 / 技术探索的长文，是文字主场 |
| Ginon Finance | finance.ginonhub.com | 财经工具站 | 行情、数据与工具；往工具深度走，不只是导航——工具要带真实数据和判断价值，浅层手工计算器不上站 |
| Ginon Trading | trading.ginonhub.com（主站），trading-review.ginonhub.com（过渡备用） | A 股复盘归档（市场纪事） | 每日盘面、连板梯队、晋级率与热点分化归档，沉淀可回看的市场记忆 |
| Ginon Travel | travel.ginonhub.com（筹备中） | 旅行记录 | 路线、见闻与沿途的茶与咖啡，记录每一次出发 |
| Ginon Gallery | gallery.ginonhub.com（筹备中） | 摄影作品 | 日常摄影陈列，用镜头留住普通日子的光 |

站群分工原则：

- **门户（本站）**只做介绍与入口，不承载具体内容；
- **Blog** 是核心子站，内容先在门户被看见、再在 Blog 被读完；
- **Finance** 与 **Trading** 是工具与数据型子站，各自独立迭代，视觉上向门户的视觉层靠拢；
- 视觉统一只统一视觉层（标识、主色、玻璃材质、字体气质），不强行统一各站主题层——Blog 是 fork 的 NotionNext Heo 主题，结构性改动需先评估可行性、局部推进。

## 技术栈

- **Vite** 用于本地开发和生产构建
- **原生 JavaScript、HTML、CSS** 实现页面、双语切换和交互
- **LiquidGlass** 提供液态玻璃材质，组件随项目本地保存
- **Canvas 2D** 渲染可交互的玻璃几何主视觉
- **Lucide** 图标路径与响应式 CSS 用于界面元素和移动端布局
- **Vercel** 托管门户，已绑定 `ginonhub.com`

## 本地运行

使用 Node.js 22.12 或更高版本。

```bash
npm ci
npm run dev
```

生产构建与本地预览

```bash
npm run build
npm run preview
```

构建产物位于 `dist/`。Vercel 配置见 `vercel.json`，无需数据库或环境变量。

## 子站配置

编辑 `sites.js` 中的 `GINON_SITES` 数组，设置名称、分类、双语描述及完整的 HTTP 或 HTTPS 地址。地址为空时，卡片展示介绍弹窗。双语字段按中文、英文顺序填写。当前 Blog / Finance / Trading 已接入正式地址，Travel / Gallery 为筹备中占位（url 为空，卡片展示介绍弹窗）。Trading 使用 url 作为主入口；backupUrl 仅保留为过渡记录，门户不展示备用入口。已上线子站在新标签页打开。

## 页面特性

- 液态玻璃导航、按钮与子站卡片
- 手机单列、平板双列和桌面布局
- 中文与英文切换
- 减少动态效果与透明度偏好支持

## 待定事项

- [x] 门户部署到 `ginonhub.com` 根域名（Vercel 项目 + DNS）
- [ ] Hero / About 文案从通用话术换成真实坐标（AI / 金融 / FDE）
- [ ] 主色决策（蓝灰 / 琥珀 / 深青），作为三站视觉统一的基准
- [ ] 子站卡片是否展示实时状态（最新文章、最新复盘日期等）
- [ ] Ginon Travel / Ginon Gallery 建站（域名暂定 travel. / gallery.ginonhub.com，门户卡片已占位）

## 第三方许可

LiquidGlass 使用 MIT 许可。Lucide 及其相关许可见 `public/licenses/`。卡片结构参考 [shadcn/ui](https://ui.shadcn.com/docs/components/card)，玻璃材质参考 [Apple 设计指南](https://developer.apple.com/design/human-interface-guidelines/materials)。


