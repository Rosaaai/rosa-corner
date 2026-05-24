export interface Thought {
  id: string;
  title: string;
  date: string;
  category: 'industry' | 'paper' | 'research' | 'random';
  summary: string;
  content: string;
  tags: string[];
  coverImage?: string | null;
}

export const thoughts: Thought[] = [
  // 行业/技术认知思考
  {
    id: '2',
    title: '生产力、生产关系、扩张媒介与资本，从铁路、电力、工业革命、互联网思考AI（尝试洞察本质时，回看过去always useful）',
    date: '2026-04-28',
    category: 'industry',
    summary: '从历史维度理解AI的本质，回看工业革命和互联网的发展规律...',
    content: `## 从历史看AI的本质

人们总是高估技术的短期价值，而低估其长期价值——资本周期泡沫的正外部性价值。`,
    tags: ['AI', '历史', '资本周期'],
  },
  {
    id: '3',
    title: '硬件产品创新不要增加太多用户习惯之外的新动作——大脑的长期路径选择是懒惰',
    date: '2026-04-20',
    category: 'industry',
    summary: '好的产品应该符合人类既有习惯，不增加新的学习成本...',
    content: `## 产品设计与人类习惯

硬件产品创新不要增加太多用户习惯之外的新动作——大脑的长期路径选择是懒惰。`,
    tags: ['产品设计', 'AI硬件'],
  },
  {
    id: '4',
    title: 'structure does matters——从不同人对相同知识的吸收和认知效率看具身智能学习',
    date: '2026-04-15',
    category: 'industry',
    summary: '知识结构对认知效率的影响，以及具身智能的学习方式...',
    content: `## Structure Does Matters

从不同人对相同知识的吸收和认知效率看具身智能学习。`,
    tags: ['具身智能', '认知'],
  },
  {
    id: '5',
    title: 'why people always comparing 自动驾驶 & 具身？——big mistake! 从基础设施、硬件功能',
    date: '2026-04-10',
    category: 'industry',
    summary: '自动驾驶和具身智能的本质区别，为什么不能简单类比...',
    content: `## 自动驾驶 ≠ 具身智能

Why people always comparing 自动驾驶 & 具身？——big mistake!`,
    tags: ['具身智能', '自动驾驶'],
  },
  // top labs & teams paper 学习解读
  {
    id: '6',
    title: 'deepseek v4',
    date: '2026-04-05',
    category: 'paper',
    summary: 'DeepSeek V4的技术解读和学习笔记...',
    content: `## DeepSeek V4 学习笔记

（内容待补充）`,
    tags: ['DeepSeek', '论文解读'],
  },
  {
    id: '7',
    title: 'jepa架构系列论文',
    date: '2026-03-28',
    category: 'paper',
    summary: 'JEPA（Joint Embedding Predictive Architecture）系列论文学习...',
    content: `## JEPA 架构系列论文

（内容待补充）`,
    tags: ['JEPA', '论文解读'],
  },
  // 有趣research方向sharing
  {
    id: '8',
    title: '看agentic ai group争家产？',
    date: '2026-03-20',
    category: 'research',
    summary: 'Agentic AI领域的竞争格局观察...',
    content: `## Agentic AI 竞争格局

（内容待补充）`,
    tags: ['Agentic AI', '研究'],
  },
  // 其他有的没的碎碎念
  {
    id: '9',
    title: 'quality i value for companion——curiosity, active, independent thinker',
    date: '2026-03-15',
    category: 'random',
    summary: '关于我所珍视的品质：好奇心、主动性、独立思考...',
    content: `## Quality I Value

quality i value for companion——curiosity, active, independent thinker`,
    tags: ['碎碎念', '价值观'],
  },
];

export const categoryLabels: Record<string, string> = {
  industry: '行业/技术认知思考',
  paper: 'top labs & teams paper 学习解读',
  research: '有趣research方向sharing',
  random: '其他有的没的碎碎念',
};

export const categoryColors: Record<string, string> = {
  industry: 'bg-emerald-50 text-emerald-600',
  paper: 'bg-blue-50 text-blue-600',
  research: 'bg-purple-50 text-purple-600',
  random: 'bg-amber-50 text-amber-600',
};
