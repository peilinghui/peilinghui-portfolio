export const profile = {
  name: '裴灵晖',
  title: '前端研发工程师',
  tagline: '构建高性能 Web 应用 · AI 搜索 · 数据可视化 · 协同文档',
  location: '北京',
  hometown: '山西',
  email: '799745776@qq.com',
  phone: '18612487731',
  about: [
    '多年前端开发经验，深耕 Vue / React 生态，具备从 0 到 1 独立交付复杂 PC 端产品的能力。',
    '熟悉 Vue、React、React Native、uni‑app 技术栈，具备 PC 端后台系统、移动端应用、小程序及数据可视化项目经验。具备良好的产品思维和独立项目落地能力，能够完成从需求分析、页面设计到前端开发的完整流程；沟通协作能力良好，责任心强，能够独立推进需求落地',
    '熟悉流式 AI 对话、ECharts 可视化、Three.js / WebGL、React Native 混合开发，注重工程化与用户体验。',
  ],
}

export const skills = [
  { category: '核心框架', items: ['Vue 2/3', 'React', 'TypeScript', 'Pinia', 'Redux'] },
  { category: '工程化', items: ['Vite', 'Webpack', 'Rollup', 'Babel', 'Git'] },
  { category: 'UI & 可视化', items: ['Element Plus', 'Ant Design', 'ECharts', 'Canvas', 'Three.js'] },
  { category: '跨端 & 其他', items: ['React Native', 'Taro', 'WebGL', '性能优化', 'Node.js'] },
]

export const experience = [
  {
    period: '2023.08 — 至今',
    company: '工银瑞信',
    role: '前端开发 · Vue 2 / Vue 3',
    highlights: [
      '企业天问智能搜索：整合文档资源，接入大模型，支持流式问答、中断回答、多场景预设',
      '数据驾驶舱：基金产品、销售/风险/财务/交易分析大盘，ECharts 图表与表格联动展示',
    ],
  },
  {
    period: '2022.03 — 2023.07',
    company: '统信软件有限公司',
    role: '前端开发 · Vue 3',
    highlights: [
      '企业级在线文档：多人协同编辑 Word / Excel / PPT / 表单',
      '从零实现可视化低代码表单设计器，支持模板、分享与数据统计',
    ],
  },
  {
    period: '2019.09 — 2022.02',
    company: '北京赞同科技有限公司',
    role: '前端开发 · React',
    highlights: [
      '数智标注平台：2D SVG 标注 + 3D 点云 Three.js 标注工具链',
      '权限体系、CVAT 二次开发、预标注流程，服务奥迪、博世等车厂合作',
    ],
  },
  {
    period: '2018.03 — 2019.07',
    company: '杭州涂鸦智能',
    role: '移动开发 · React Native',
    highlights: [
      'IoT 智能家居 RN 面板开发：空调、开关、窗帘等设备控制页',
      'iOS 原生组件封装，Redux 数据流与热更新面板部署',
    ],
  },
]

export type ProjectCategory = 'pc' | 'miniapp' | 'app'

export type Project = {
  slug: string
  name: string
  period: string
  category: ProjectCategory
  stack: string[]
  desc: string
  demoPath: string
  qrcode?: string
}

export const projectCategories: { id: ProjectCategory; label: string; en: string }[] = [
  { id: 'pc', label: 'PC 端', en: 'DESKTOP' },
  { id: 'miniapp', label: '小程序', en: 'MINI PROGRAM' },
  { id: 'app', label: 'APP', en: 'MOBILE APP' },
]

export const projects: Project[] = [
  {
    slug: 'ai-search',
    name: '天问 AI 智能搜索文档库',
    period: '2023.08 — 2026.05',
    category: 'pc',
    stack: ['Vue 2', 'AI', '流式传输'],
    desc: '搜索+AI+知识库，RAG 流程，文档搜索加载一切分一向量化一存储一检索一生成，支持 PDF / Word / PPT / 音视频等多格式预览与文档总结分析。',
    demoPath: '/demo/ai-search',
  },
  {
    slug: 'dashboard',
    name: '大数据驾驶舱',
    period: '2023.08 — 2026.05',
    category: 'pc',
    stack: ['Vue 3', 'Vite', 'Pinia', 'ECharts','Vxe-table'],
    desc: '基金产品与经理分析大盘，负责信用风险模块的饼图、条形图与表格可视化。',
    demoPath: '/demo/dashboard',
  },
  {
    slug: 'form-designer',
    name: '畅写文档',
    period: '2022.03 — 2023.08',
    category: 'pc',
    stack: ['Vue 3', 'Element Plus', 'Webpack'],
    desc: '私有化部署协同文档平台，实现类 VForm3 的可视化表单设计器与统计图表。',
    demoPath: '/demo/form-designer',
  },
  // {
  //   slug: 'annotation',
  //   name: '标注平台',
  //   period: '2019 — 2022',
  //   category: 'pc',
  //   stack: ['React', 'Three.js', 'WebGL', 'Canvas'],
  //   desc: '2D/3D 数据标注平台，含矩形、多边形、点云立体框等工具，支持 AI 预标注。',
  //   demoPath: '/demo/annotation',
  // },
  // {
  //   slug: 'meeting-room',
  //   name: '会议室预定小程序',
  //   period: '—',
  //   category: 'miniapp',
  //   stack: ['Taro', '企业微信'],
  //   desc: '企业内部会议室预定与管理，企业微信登录与云平台数据同步。',
  //   demoPath: '/demo/meeting-room',
  // },
  {
    slug: 'save-plan',
    name: '存够计划本',
    period: '—',
    category: 'miniapp',
    stack: ['微信小程序'],
    desc: '个人储蓄目标规划小程序，设定存够金额与期限，可视化追踪进度与记账记录。',
    demoPath: '/demo/save-plan',
    qrcode: '/projects/save-plan-qrcode.png',
  },
  {
    slug: 'social-app',
    name: '领域 APP',
    period: '—',
    category: 'app',
    stack: ['React Native', 'Dva', 'WebSocket'],
    desc: '社交型移动端应用，领域推荐、话题讨论、群聊与私信模块。',
    demoPath: '/demo/social-app',
  },
  {
    slug: 'iot',
    name: '涂鸦智能 APP',
    period: '—',
    category: 'app',
    stack: ['React Native', 'Hybrid'],
    desc: '智能家居 IoT 应用，RN + 原生混合开发，覆盖多类设备控制面板。',
    demoPath: '/demo/iot',
  },
]

export const education = [
  { period: '2015.09 — 2018.03', school: '浙江大学', major: '软件工程', degree: '硕士' },
  { period: '2011.09 — 2015.06', school: '天津工业大学', major: '计算机科学与技术', degree: '本科' },
]

export const navItems = [
  { id: 'about', label: '关于' },
  { id: 'skills', label: '技能' },
  { id: 'experience', label: '经历' },
  { id: 'projects', label: '项目' },
  { id: 'education', label: '教育' },
  { id: 'contact', label: '联系' },
]
