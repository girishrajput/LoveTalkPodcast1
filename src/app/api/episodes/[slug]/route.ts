import { NextResponse } from 'next/server';
import { getStoredEpisodes, saveStoredEpisodes } from '@/lib/data';

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  const episodes = getStoredEpisodes();
  const episode = episodes.find(e => e.slug === params.slug);

  if (!episode) {
    return NextResponse.json({ error: 'Episode not found' }, { status: 404 });
  }

  return NextResponse.json({ episode });
}

export async function DELETE(
  request: Request,
  { params }: { params: { slug: string } }
) {
  const episodes = getStoredEpisodes();
  const updated = episodes.filter(e => e.slug !== params.slug);
  saveStoredEpisodes(updated);

  return NextResponse.json({ success: true, message: 'Episode deleted' });
}
