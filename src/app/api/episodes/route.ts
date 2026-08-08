import { NextResponse } from 'next/server';
import { INITIAL_EPISODES, getStoredEpisodes, saveStoredEpisodes } from '@/lib/data';
import { Episode } from '@/lib/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('q')?.toLowerCase() || '';
  const lang = searchParams.get('lang') || 'all';
  const tag = searchParams.get('tag') || 'all';

  let episodes = getStoredEpisodes();

  if (search) {
    episodes = episodes.filter(ep => 
      ep.title.toLowerCase().includes(search) || 
      ep.description.toLowerCase().includes(search) ||
      ep.tags.some(t => t.toLowerCase().includes(search))
    );
  }

  if (lang !== 'all') {
    episodes = episodes.filter(ep => ep.language === lang);
  }

  if (tag !== 'all') {
    episodes = episodes.filter(ep => ep.tags.includes(tag));
  }

  return NextResponse.json({ episodes });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const current = getStoredEpisodes();

    const newEpisode: Episode = {
      id: `ep-${Date.now()}`,
      title: body.title,
      episode_number: Number(body.episode_number) || current.length + 1,
      slug: body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      description: body.description,
      audio_url: body.audio_url || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      audio_duration: Number(body.audio_duration) || 1800,
      cover_image: body.cover_image || '/images/podcast_cover.jpg',
      language: body.language || 'english',
      tags: body.tags || ['Relationships'],
      publish_date: body.publish_date || new Date().toISOString(),
      is_published: body.is_published ?? true,
      listens_count: 0,
      transcript_en: body.transcript_en || '',
      transcript_hi: body.transcript_hi || '',
      comments: []
    };

    const updated = [newEpisode, ...current];
    saveStoredEpisodes(updated);

    return NextResponse.json({ episode: newEpisode, success: true }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to create episode' }, { status: 400 });
  }
}
