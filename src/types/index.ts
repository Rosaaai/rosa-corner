export interface Article {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  content?: string;
  tags?: string[];
  coverImage?: string | null;
  comments?: Comment[];
}

export interface ContentCategory {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  icon: string;
  href: string;
}

export interface SocialTag {
  icon: string;
  label: string;
}

export interface Hobby {
  icon: string;
  name: string;
}

export interface Comment {
  id: string;
  articleId: string;
  author: string;
  content: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface TravelLocation {
  id: string;
  name: string;
  nameEn: string;
  country: string;
  coordinates: [number, number];
  date: string;
  description: string;
  thoughts: string;
  images: string[];
}
