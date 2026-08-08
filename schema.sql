-- Schema for Love Talk Podcast Database (Supabase PostgreSQL)

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Episodes Table
CREATE TABLE IF NOT EXISTS episodes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  episode_number INTEGER UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  audio_url TEXT NOT NULL,
  audio_duration INTEGER NOT NULL, -- in seconds
  cover_image TEXT NOT NULL,
  language TEXT DEFAULT 'english', -- 'english', 'hindi', or 'bilingual'
  tags TEXT[] DEFAULT '{}',
  publish_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  is_published BOOLEAN DEFAULT true,
  transcript_en TEXT,
  transcript_hi TEXT,
  listens_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Users Table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Comments Table
CREATE TABLE IF NOT EXISTS comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  episode_id UUID REFERENCES episodes(id) ON DELETE CASCADE,
  user_name TEXT NOT NULL,
  user_email TEXT NOT NULL,
  user_avatar TEXT,
  rating INTEGER DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  content TEXT NOT NULL,
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Subscribers Table (Newsletter)
CREATE TABLE IF NOT EXISTS subscribers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS (Row Level Security) Policies
ALTER TABLE episodes ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;

-- Allow public read access to published episodes
CREATE POLICY "Public read published episodes" ON episodes
  FOR SELECT USING (is_published = true);

-- Allow public read access to comments
CREATE POLICY "Public read comments" ON comments
  FOR SELECT USING (true);

-- Allow anyone to insert comments
CREATE POLICY "Public insert comments" ON comments
  FOR INSERT WITH CHECK (true);

-- Allow anyone to subscribe to newsletter
CREATE POLICY "Public insert subscribers" ON subscribers
  FOR INSERT WITH CHECK (true);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_episodes_slug ON episodes(slug);
CREATE INDEX IF NOT EXISTS idx_episodes_publish_date ON episodes(publish_date DESC);
CREATE INDEX IF NOT EXISTS idx_episodes_language ON episodes(language);
CREATE INDEX IF NOT EXISTS idx_comments_episode_id ON comments(episode_id);
