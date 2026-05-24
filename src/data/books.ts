export interface Book {
  id: string;
  title: string;
  author: string;
  cover: string;
  description: string;
  tags: string[];
  status: 'reading' | 'want-to-read';
}

export interface Course {
  id: string;
  title: string;
  platform: string;
  url: string;
  description: string;
  tags: string[];
  status: 'learning' | 'want-to-learn';
}

export const books: Book[] = [
  {
    id: '1',
    title: 'The Analogical Mind',
    author: 'Dedre Gentner, Keith Holyoak, Boicho Kokinov',
    cover: '/images/book-analogical.jpg',
    description: '人类认知主要是一个关系引擎，而不是计算引擎。类比是人类认知的核心。',
    tags: ['认知科学', '论文集'],
    status: 'reading',
  },
  {
    id: '2',
    title: 'How the Mind Works',
    author: 'Steven Pinker',
    cover: '/images/book-mind.jpg',
    description: '从进化角度探究认知与意识，将大脑当做计算处理器来看待。',
    tags: ['认知科学', '进化心理学'],
    status: 'reading',
  },
  {
    id: '3',
    title: 'The Language Instinct',
    author: 'Steven Pinker',
    cover: '/images/book-language.jpg',
    description: '人类语言进化的奥秘，语言本能的深度探索。',
    tags: ['语言学', '认知科学'],
    status: 'reading',
  },
  {
    id: '4',
    title: '泡沫逃生',
    author: 'Engines That Move Markets',
    cover: '/images/book-paomao.jpg',
    description: '技术进步与科技投资简史，在技术的迭代和资本的周期中发现推动市场增长的力量。',
    tags: ['科技投资', '历史'],
    status: 'want-to-read',
  },
];

export const courses: Course[] = [
  {
    id: '1',
    title: 'MIT How2AI',
    platform: 'MIT',
    url: 'https://mit-mi.github.io/how2ai-course/spring2025/',
    description: 'MIT的人工智能实践课程，涵盖从研究到应用的完整流程。',
    tags: ['AI', '课程'],
    status: 'learning',
  },
];
