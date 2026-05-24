import type { Article, ContentCategory, Comment } from '@/types';

export const articles: Article[] = [
  {
    id: '1',
    title: '主流LLM像一个SF人,严肃场景需要NT人—基模依旧有洗牌空间',
    date: '2026-01-15',
    category: '流动的坐标',
    summary: '探讨大语言模型在不同应用场景下的表现，以及基础模型市场的竞争格局和商业化路径...',
    content: `## 主流LLM像一个SF人

一直在思考AI时代"人"的什么能力会变得最重要。

很久之前觉得是逻辑思考、批判性思维能力，但发现普通人的辩证、系统性思维能力其实不如一些模型。甚至不会主动去query。

某一天突然觉得是好奇心、问问题的能力。

是产生spark和enchanted ideas的creative mind，是passion driven的落地能力。

是people with intellectual aspirations and strong execution.

Given人是流动的信息是Share的，存不存在真的技术壁垒？能存在多久？

AI更大的意义和价值在于能让人做之前做不到的事情，让人在以天为计数单位的时间里学会以年为计数单位learning的技能点。学金融的人可以成为设计师，学语言的人可以创造一个网站。

You can be anything you want, faster and more convenient.

重要的是you want to be and you hold boundless imaginations.`,
    tags: ['AI', 'LLM', '投资思考'],
    coverImage: '/images/articles/article-1.jpg',
    comments: [],
  },
  {
    id: '2',
    title: '人们总是高估技术的短期价值，而低估其长期价值——资本周期泡沫的正外部性价值',
    date: '2026-01-10',
    category: '流动的坐标',
    summary: '从资本周期的角度分析技术投资的泡沫现象，以及泡沫对技术发展的正向推动作用...',
    content: `## 资本周期与技术泡沫

人们总是高估技术的短期价值，而低估其长期价值。

从Gartner技术成熟度曲线来看，每一项新技术都会经历：
- 技术萌芽期
- 期望膨胀期  
- 泡沫破裂低谷期
- 稳步爬升复苏期
- 生产成熟期

这个过程中，资本泡沫实际上起到了重要的正外部性作用：
1. 吸引大量人才进入该领域
2. 推动基础设施快速建设
3. 加速技术迭代和试错
4. 培育用户习惯和市场教育

作为投资人，我们需要在泡沫中保持清醒，在低谷中看到希望。`,
    tags: ['投资', '技术', '资本周期'],
    coverImage: '/images/articles/article-2.jpg',
    comments: [],
  },
  {
    id: '3',
    title: '很多时候速度就是壁垒，背后是敏锐的洞察力、执行力、组队能力和战略定力',
    date: '2026-01-05',
    category: '流动的坐标',
    summary: '速度作为竞争壁垒的多维度分析，以及构建速度优势所需的核心能力...',
    content: `## 速度即壁垒

在创业和投资中，速度往往是最重要的竞争壁垒。

但速度不是简单的"快"，而是：
- **敏锐的洞察力** - 比别人更早看到机会
- **强大的执行力** - 快速将想法落地
- **优秀的组队能力** - 找到志同道合的伙伴
- **坚定的战略定力** - 在喧嚣中保持专注

Mercor服务了一个被忽视但正在迅速增长的客户群体：AI Labs及中小企业客户。这部分客户目前大厂流程覆盖不到，而自建又有空白。

Mercor的核心优势是其速度，这在AI模型的竞争中至关重要。`,
    tags: ['创业', '战略', '执行力'],
    coverImage: null,
    comments: [],
  },
  {
    id: '4',
    title: '产品需要符合人类习惯，不要增加太多新的动作场景—关于AI硬件思考',
    date: '2025-12-28',
    category: '流动的坐标',
    summary: 'AI硬件产品设计的第一性原理思考，如何在不改变用户习惯的前提下融入AI能力...',
    content: `## AI硬件的第一性原理

好的产品应该：
1. 符合人类既有习惯
2. 不增加新的学习成本
3. 在原有场景中自然融入AI能力

用户需要的不是"AI产品"，而是"更好的产品"。AI只是手段，不是目的。

最成功的AI硬件，往往是那些让用户感觉不到AI存在的产品。`,
    tags: ['AI硬件', '产品设计', '用户体验'],
    coverImage: null,
    comments: [],
  },
  {
    id: '5',
    title: '我真的适合做投资吗。我太热爱这个行业了，但我总听到很多声音',
    date: '2025-12-20',
    category: '流动的坐标',
    summary: '一个00后投资人对职业选择的内心独白，关于热爱、坚持和自我怀疑...',
    content: `## 内心的声音

我真的适合做投资吗？

我太热爱这个行业了，但我总听到很多声音：
- "你太年轻了"
- "你不懂行业"
- "你没有资源"

但我想做一个不人云亦云、扎实做研究、独立思考的投资人。

不只筛选和锐评，更看见、陪伴和赋能。

这条路很难，但我愿意走下去。`,
    tags: ['职业思考', '投资', '成长'],
    coverImage: null,
    comments: [],
  },
  {
    id: '6',
    title: '阶跃星辰-AI infra: 算法，infra，数据',
    date: '2025-12-15',
    category: '流动的坐标',
    summary: '深入分析AI基础设施的核心要素，以及阶跃星辰在这一领域的布局和思考...',
    content: `## AI基础设施的三要素

AI基础设施的核心在于三个要素：
1. **算法** - 模型的智能水平
2. **Infra** - 算力和工程能力
3. **数据** - 训练数据的质量和规模

阶跃星辰在这三个维度上都有深厚的积累，特别是在国产AI芯片适配和自主可控数据库方面。`,
    tags: ['AI', '基础设施', '技术'],
    coverImage: null,
    comments: [],
  },
];

// 待审核评论（模拟数据库存储）
export const pendingComments: Comment[] = [];

// 已发布评论
export const publishedComments: Record<string, Comment[]> = {};

export const contentCategories: ContentCategory[] = [
  {
    id: 'thoughts',
    title: '00后投资人的',
    titleEn: 'Creases of Thought',
    description: '投资思考与观点',
    icon: 'Sparkles',
    href: '#articles',
  },
  {
    id: 'books',
    title: '没读过多少书的人的',
    titleEn: 'Book & Podcast Sharing',
    description: '读书笔记与播客分享',
    icon: 'BookOpen',
    href: '#books',
  },
  {
    id: 'travel',
    title: '风的方向集',
    titleEn: 'Travel Map',
    description: '旅行足迹与故事',
    icon: 'Globe',
    href: '#travel',
  },
];

export const socialTags = [
  { icon: 'User', label: 'Gen Z' },
  { icon: 'Zap', label: 'ENTJ / ENTP' },
  { icon: 'Star', label: 'Libra' },
];

export const educationInfo = [
  { icon: 'GraduationCap', label: "清华经管 | Bachelor's Degree" },
  { icon: 'Award', label: 'Ivy League Finance Admit' },
  { icon: 'Target', label: '正努力成为一名qualified VCer' },
];

export const hobbies = [
  { icon: 'Lightbulb', name: 'Tech/philosophy-obsessed' },
  { icon: 'Music', name: 'Jazz & Urban Dancer' },
  { icon: 'Mountain', name: 'Snowboarding' },
  { icon: 'Trees', name: 'Hiking' },
  { icon: 'Mic', name: 'Stand-up Comedy' },
  { icon: 'Palette', name: 'Art' },
];

// 评论管理函数
export function addComment(articleId: string, comment: Omit<Comment, 'id' | 'status' | 'createdAt' | 'articleId'>): Comment {
  const newComment: Comment = {
    ...comment,
    articleId,
    id: Date.now().toString(),
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  pendingComments.push(newComment);
  return newComment;
}

export function approveComment(commentId: string): void {
  const index = pendingComments.findIndex(c => c.id === commentId);
  if (index !== -1) {
    const comment = pendingComments[index];
    comment.status = 'approved';
    pendingComments.splice(index, 1);
    
    if (!publishedComments[comment.articleId]) {
      publishedComments[comment.articleId] = [];
    }
    publishedComments[comment.articleId].push(comment);
  }
}

export function rejectComment(commentId: string): void {
  const index = pendingComments.findIndex(c => c.id === commentId);
  if (index !== -1) {
    pendingComments.splice(index, 1);
  }
}

export function getCommentsByArticle(articleId: string): Comment[] {
  return publishedComments[articleId] || [];
}

export function getPendingComments(): Comment[] {
  return pendingComments;
}
