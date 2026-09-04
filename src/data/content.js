// ============================================================
//  内容数据 — 集中管理（全中文，除导航栏辅助英文与工具名）
// ============================================================

export const profile = {
  brand: 'MRA.',
  name: 'Yu Xinzhong',
  nameZh: '余新仲',
  rolesZh: '绑骨师',
  rolesEn: 'Rigger',
  heroLine1: '数字角色',
  heroLine2: '因形而立',
  heroStatement:
    '从拓扑到骨骼，从造型到绑定 —— 我让数字角色拥有可以呼吸、可以表达的身体。',
  email: '3234634146@qq.com',
  phone: '+86 132 6855 4793',
  phonePlain: '132 6855 4793',
  location: '广州 · Guangzhou, CN',
  availability: '接受 2026 Q1 合作邀约',
  // 个人档案卡片的基础资料（按用户参考图格式新增）
  // 自我介绍（个人档案最下方，分为两部分）
  bio: [
    {
      title: '关于我',
      body:
        '你好，我是广东工程职业技术学院2027届应届生，是一名专注于 3D 角色骨骼绑定的绑骨师。从接触数字角色开始，我就对"让角色真正动起来、活起来"这件事有着强烈的兴趣——在保证骨架结构严谨、皮肤权重干净、控制器好用的前提下，尽可能为角色保留更多表演空间，是我一直追求的工作目标。',
    },
    {
      title: '关于绑骨',
      body:
        '我在工作中习惯先理清需求再落地执行，重视和建模师、动画师的沟通协作。面对游戏实时角色、影视级高模绑定项目，交付前会完成姿态自检与压力测试，保证资产可直接给到下游同事使用，减少沟通返工。\n在校参与中国国际大学生创新大赛，负责模型跨软件切换、骨骼绑定；跟随老师参与三下乡活动，对接企业与政府完成赛事相关绑骨制作。技能大赛中负责人物骨骼绑定与基础动作制作，实现行走、奔跑、跳跃、武器打击等动画。',
    },
  ],
  facts: {
    gender: '男',
    birth: '2006.05.28',
    age: '20',
    weight: '135',
    height: '177',
    ethnicity: '汉',
  },
  socials: [
    { label: 'ArtStation', handle: '/yuxinzhong', href: '#' },
    { label: 'QQ', handle: '3234634146', href: '#' },
    { label: '微信', handle: 'yxz9620nk', href: '#' },
  ],
  // 个人简历 01 部分底部：教育经历 + 在校经历（来自参考图）
  education: [
    {
      school: '广东工程职业技术学院',
      major: '虚拟现实技术应用 | 专科',
      period: '2024.09 – 2027.09',
    },
  ],
  awards: [
    '广东省职业院校学生专业技能大赛数字化产品设计与开发赛项 · 广东省二等奖',
    '广东工程职业技术学院艺术设计学院中国国际大学生创新大赛（2026）· 院赛二等奖',
  ],
};

// 社交媒体与联系方式链接
export const socials = profile.socials;

// 个人数据（按需求：去除8年经验/商业项目资料；行业工具精通改为 7）
export const stats = [
  { value: 60, suffix: '+', label: '可交付角色' },
  { value: 120, suffix: '+', label: '角色绑定制作' },
  { value: 7, suffix: '', label: '行业工具精通' },
  { value: 40, suffix: '%+', label: '绑定效率提升' },
];

// 精选项目（字段与 Projects.jsx 完全对齐；去商业/去动画表演表述）
export const projects = [
  {
    id: 'p01',
    title: '墨·龙',
    type: '风格化角色 · 水墨题材',
    role: '角色造型 / 水墨材质表现 / 渲染',
    client: '模型教程来自互联网Kurtips老师',
    tags: ['风格化', '水墨题材', '角色建模', '材质绘制'],
    summary:
      '国风水墨题材的风格化龙角色，以写意笔触配合黑色墨韵层次，在保留传统水墨留白与晕染质感的同时完成完整建模与材质流程，兼具东方审美与实时渲染表现力。',
    cover: '/mo-dragon.jpg',
    // 视频：使用封面图作为预览海报；点击时在简介下方弹出的视频播放区
    video: { poster: '/mo-dragon.jpg', src: '/mo-dragon-showreel.mp4' },
  },
  {
    id: 'p02',
    title: '狐望蝶',
    type: '卡通风格角色 · 实时渲染',
    role: '角色建模/狐狸绑骨',
    client: '模型教程来自互联网Kurtips老师',
    tags: ['卡通风格', '角色建模', '材质绘制', '实时渲染'],
    summary:
      '卡通风格森林狐狸双角色场景，以柔和次表面散射与青蓝童话色调营造治愈氛围。完整覆盖角色高模、拓扑、UV、卡通材质与实时灯光渲染，突出角色眼神情感与萤火粒子的夜晚氛围感。',
    cover: '/fox-forget-butterfly.jpg',
    video: { poster: '/fox-forget-butterfly.jpg', src: '/huwangdie-showreel.mp4' },
  },
  {
    id: 'p03',
    title: '跃',
    type: '风格化角色 · 绑定交付',
    role: '造型优化 / 身体绑定',
    client: '背景图片来自互联网/模型为原创',
    tags: ['风格化', '姿态设计', '身体绑定'],
    summary:
      '风格化角色的造型与绑定交付，完整体现从概念适配到骨架落地的流程。关注姿态剪影与轮廓呼吸，让角色在镜头里更有张力。',
    cover: '/jump-style-cover.png',
    video: { poster: '/jump-style-cover.png', src: '/jump-style-showreel.mp4' },
  },
  {
    id: 'p04',
    title: '古人•骨架系统',
    type: '角色模型绑定',
    role: '模型绑定/模型动画',
    client: '模型来自互联网',
    tags: ['身体绑定', '动画设计'],
    summary:
      '完成古代人物角色骨骼绑定与动画制作。为古人角色搭建骨骼骨架，调节权重实现身体各部位自然运动；制作基础肢体动画，还原人物行走、姿态动作，让静态模型具备可动画的表演能力。',
    cover: '/skeleton-tools-cover.png',
    video: { poster: '/skeleton-tools-cover.png', src: '/ancient-skeleton-showreel.mp4' },
  },
  {
    id: 'p05',
    title: '清影 · 基础动作',
    type: '绑骨•基础动作',
    role: '骨骼绑定/基础动作',
    client: '模型来自互联网',
    tags: ['东方风格', '骨骼绑定', '基础动作'],
    summary:
      '完成人物模型的基础骨架绑定，实现行走、奔跑、后空翻、跳跃、攀爬等基础动画，同时需额外实现手持棍棒的绑定与动画适配。',
    cover: '/qingying-cover.png',
    video: { poster: '/qingying-cover.png', src: '/qingying-showreel.mp4' },
  },
  {
    id: 'p06',
    title: '沙和尚',
    type: '绑骨•游戏角色',
    role: '绑骨/基础动作',
    client: '模型来自互联网',
    tags: ['游戏角色', '基础绑骨', '装配拆分', '基础动作'],
    summary:
      '完成人物模型基础骨架绑定，需额外处理手持武器逻辑，并实现待机、行走、奔跑、跳跃等基础动画。',
    cover: '/chilin-cover.png',
    video: { poster: '/chilin-cover.png', src: '/chilin-showreel.mp4' },
  },
  {
    id: 'p07',
    title: 'Funingna',
    type: '风格化角色模型',
    role: '模型制作 / 身体绑定 / 动作制作',
    client: '背景模型来自互联网，角色模型来自原神芙宁娜自制二创',
    tags: ['角色建模', '骨骼绑定'],
    summary:
      '对原神芙宁娜进行二创建模，再进行基础绑骨，可以让角色进行一些简单的基础动作。',
    cover: '/funingna-cover.png',
    video: { poster: '/funingna-cover.png', src: '/funingna-showreel.mp4' },
  },
  {
    id: 'p08',
    title: '作品待定',
    type: '骨骼绑定 · 制作中',
    role: '待定',
    client: '待定',
    tags: ['制作中'],
    summary: '该作品正在制作中，敬请期待。',
    cover: '/wip-2.jpg',
    video: { poster: '/wip-2.jpg' },
  },
  {
    id: 'p09',
    title: '作品待定',
    type: '材质绘制 · 制作中',
    role: '待定',
    client: '待定',
    tags: ['制作中'],
    summary: '该作品正在制作中，敬请期待。',
    cover: '/wip-3.jpg',
    video: { poster: '/wip-3.jpg' },
  },
  {
    id: 'p10',
    title: '作品待定',
    type: '表情系统 · 制作中',
    role: '待定',
    client: '待定',
    tags: ['制作中'],
    summary: '该作品正在制作中，敬请期待。',
    cover: '/wip-4.jpg',
    video: { poster: '/wip-4.jpg' },
  },
  {
    id: 'p11',
    title: '作品待定',
    type: '动画制作 · 制作中',
    role: '待定',
    client: '待定',
    tags: ['制作中'],
    summary: '该作品正在制作中，敬请期待。',
    cover: '/wip-5.jpg',
    video: { poster: '/wip-5.jpg' },
  },
  {
    id: 'p12',
    title: '作品待定',
    type: '灯光渲染 · 制作中',
    role: '待定',
    client: '待定',
    tags: ['制作中'],
    summary: '该作品正在制作中，敬请期待。',
    cover: '/wip-6.jpg',
    video: { poster: '/wip-6.jpg' },
  },
];

// 个人优势 / 核心能力（字段与 Advantages.jsx 对齐）
export const advantages = [
  {
    title: '角色建模',
    desc: '从概念设计到高模雕刻，兼顾拓扑干净度与最终画面表现，让角色经得起任何镜头的考验。',
    glyph: 'topology',
    metric: '60+ 可交付角色',
    points: [
      '写实人体解剖与比例把控',
      '风格化角色造型语言把握',
      '生物与怪物结构推演',
      '拓扑重建与 UV 布局优化',
    ],
  },
  {
    title: '骨骼绑定',
    desc: '高性能身体与面部系统，兼顾表现力与制作效率，同时保证可维护可迭代。',
    glyph: 'bone',
    metric: '120+ 完整绑定交付',
    points: [
      '人体四足与生物多足骨架',
      '面部 200+ Blendshape 表情',
      '皮肤权重与肌肉模拟',
      '清晰直观的控制器 UI',
    ],
  },
  {
    title: '流程与工具',
    desc: '用脚本、规范与自动化把效率沉淀成团队资产，把重复劳动交给机器。',
    glyph: 'spark',
    metric: '绑定提效 40%+',
    points: [
      'MEL / JS 自动化脚本',
      '模块化绑定框架开发',
      '引擎对接与资产标准',
      '团队制作规范与文档',
    ],
  },
];

// 首页底部标签（按用户要求：卡通风格 / 角色建模 / 材质绘制 / 实时渲染）
// 注：About 页面的工具栈也复用这一组（保持与首页一致）
// 工具栈（首页底部跑马灯 + 个人简历 02 工具栈通用；大小写按用户指定）
export const toolstack = [
  'Blender',
  'Unreal Engine',
  'Photoshop',
];

// 区段 meta — 用于横向导航（id 与各 section 完全一致）
// 按用户需求：导航项只剩 3 个 —— 首页 / 作品合集 / 个人简历
export const sections = [
  { id: 'top', label: '首页', en: 'Home', title: '首屏' },
  { id: 'work', label: '作品合集', en: 'Works', title: '精选项目' },
  { id: 'about', label: '个人简历', en: 'Resume', title: '个人简历' },
];

// 个人简历底部的简化能力模块（按用户要求移除动画表演 + 移除角色建模）
export const resumeSkills = [
  {
    id: 'sk-rig',
    title: '骨骼绑定',
    subtitle: 'Rigging',
    summary: '高性能身体与面部系统，兼顾表现力与制作效率，可迭代可维护。',
    points: [
      '人体 / 四足 / 多足生物骨架',
      '面部 200+ Blendshape 表情',
      '皮肤权重与肌肉模拟',
      '直观的控制器 UI',
    ],
  },
];
