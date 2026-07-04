# 裴灵晖 · 个人网站

基于简历生成的前端工程师个人作品集站点。

## 本地预览

```bash
npm install
npm run dev
```

浏览器打开终端显示的本地地址（通常是 `http://localhost:5173`）。

## 构建部署

```bash
npm run build
npm run preview
```

构建产物在 `dist/` 目录，可部署到 GitHub Pages、Vercel、Netlify 等平台。

## 技术栈

- React 19 + TypeScript
- Vite 6
- 纯 CSS（无 UI 框架，便于自定义）

## 项目 Demo

首页「项目经历」卡片可点击进入交互 Demo：

| 项目 | 路由 |
|------|------|
| 天问 AI 智能搜索 | `/demo/ai-search` |
| 大数据驾驶舱 | `/demo/dashboard` |
| 畅写文档 · 表单设计器 | `/demo/form-designer` |
| 易图通标注平台 | `/demo/annotation` |
| 会议室预定小程序 | `/demo/meeting-room` |
| 领域 APP | `/demo/social-app` |
| 涂鸦智能 APP | `/demo/iot` |

## 内容来源

站点内容来自 `裴灵晖-前端开发.pdf` 简历，可在 `src/data/profile.ts` 中修改。
