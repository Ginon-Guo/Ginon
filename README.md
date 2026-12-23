# Ginon

Ginon 是个人 IP 品牌的统一门户。最初的想法是将原先承担主站角色的 Blog 归入子站，让品牌首页负责对外介绍 Ginon，并成为各个独立站点的入口。

## 品牌构想

首页围绕创作、思考与技术探索建立统一的视觉表达。访客可以先了解品牌，再进入各子站。Blog 是已确认的子站，Lab 和 Tools 是用于演示站点矩阵的示例，可按实际项目替换。

## 技术栈

- **Vite** 用于本地开发和生产构建
- **原生 JavaScript、HTML、CSS** 实现页面、双语切换和交互
- **LiquidGlass** 提供液态玻璃材质，组件随项目本地保存
- **Canvas 2D** 渲染可交互的玻璃几何主视觉
- **Lucide** 图标路径与响应式 CSS 用于界面元素和移动端布局
- **Vercel** 作为计划使用的静态托管平台，配置已就绪，尚未部署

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

编辑 `sites.js` 中的 `GINON_SITES` 数组，设置名称、分类、双语描述及完整的 HTTP 或 HTTPS 地址。地址为空时，卡片展示介绍弹窗。双语字段按中文、英文顺序填写。

## 页面特性

- 液态玻璃导航、按钮与子站卡片
- 手机单列、平板双列和桌面布局
- 中文与英文切换
- 减少动态效果与透明度偏好支持

## 第三方许可

LiquidGlass 使用 MIT 许可。Lucide 及其相关许可见 `public/licenses/`。卡片结构参考 [shadcn/ui](https://ui.shadcn.com/docs/components/card)，玻璃材质参考 [Apple 设计指南](https://developer.apple.com/design/human-interface-guidelines/materials)。
