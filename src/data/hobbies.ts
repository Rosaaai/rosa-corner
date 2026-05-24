export interface HobbyPhoto {
  id: string;
  image: string;
  title: string;
  tags: string[];
  aspectRatio: 'portrait' | 'landscape' | 'square';
}

export const hobbyPhotos: HobbyPhoto[] = [
  {
    id: '1',
    image: '/images/hobbies-ski.jpg',
    title: '雪场日常 🏔️',
    tags: ['滑雪', '运动', '户外'],
    aspectRatio: 'portrait',
  },
  {
    id: '2',
    image: '/images/hobbies-dance.jpg',
    title: '舞房时刻 💃',
    tags: ['跳舞', 'Jazz', 'Urban'],
    aspectRatio: 'portrait',
  },
  {
    id: '3',
    image: '/images/hobbies-climb.jpg',
    title: '攀岩挑战 🧗‍♀️',
    tags: ['攀岩', '运动', '挑战'],
    aspectRatio: 'portrait',
  },
];
