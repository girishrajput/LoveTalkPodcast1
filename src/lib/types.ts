export type Language = 'english' | 'hindi' | 'bilingual';

export interface Comment {
  id: string;
  episode_id: string;
  user_name: string;
  user_email: string;
  user_avatar?: string;
  rating: number; // 1-5
  content: string;
  likes_count: number;
  created_at: string;
}

export interface Episode {
  id: string;
  title: string;
  episode_number: number;
  slug: string;
  description: string;
  audio_url: string;
  audio_duration: number; // seconds
  cover_image: string;
  language: Language;
  tags: string[];
  publish_date: string;
  is_published: boolean;
  transcript_en?: string;
  transcript_hi?: string;
  listens_count: number;
  comments?: Comment[];
}

export interface Subscriber {
  id: string;
  email: string;
  name?: string;
  subscribed_at: string;
}

export type CategoryTag = 
  | 'All'
  | 'Self-Love'
  | 'Dating & Relationships'
  | 'Communication'
  | 'Emotional Wellness'
  | 'Marriage & Future'
  | 'Hindi Special';
