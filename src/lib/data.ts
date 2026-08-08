import { Episode, Comment, Subscriber } from './types';

export const INITIAL_EPISODES: Episode[] = [
  {
    id: 'ep-14',
    title: 'Why Self Connection is the Foundation of Love',
    episode_number: 14,
    slug: 'why-self-connection-is-the-foundation',
    description: 'In this episode, Tim & Chels dive deep into why understanding your own emotional needs, boundaries, and inner child is the prerequisite for building a healthy, lasting relationship.',
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    audio_duration: 1840, // 30m 40s
    cover_image: '/images/episode_1.jpg',
    language: 'english',
    tags: ['Self-Love', 'Emotional Wellness', 'Relationships'],
    publish_date: '2026-08-07T09:00:00Z',
    is_published: true,
    listens_count: 14200,
    transcript_en: `[00:00] Tim: Welcome back to Love Talk Podcast! I'm Tim.
[00:05] Chels: And I'm Chels! Happy Friday everyone.
[00:10] Tim: Today we are talking about something that hits close to home for so many of us - why you cannot truly love someone else until you build a deep connection with yourself.
[00:45] Chels: Absolutely Tim. Overthinking, anxious attachment, and constant reassurance seeking often stem from losing touch with our own self-worth.
[02:15] Tim: We share 3 actionable steps to practice self-compassion, ground your emotions, and show up authentically in your dating life.`,
    transcript_hi: `[00:00] टिम: लव टॉक्स पॉडकास्ट में आपका स्वागत है! मैं टिम हूँ।
[00:05] चेल्स: और मैं चेल्स! आप सभी को शुभ शुक्रवार।
[00:10] टिम: आज हम एक ऐसे विषय पर बात कर रहे हैं जो हम सभी के दिल के बहुत करीब है - जब तक आप खुद से गहरा जुड़ाव नहीं बनाते, तब तक आप किसी और से सच्चा प्यार कैसे कर सकते हैं?
[00:45] चेल्स: बिल्कुल टिम। अत्यधिक सोचना (overthinking) और लगातार आश्वासन मांगना अक्सर खुद से जुड़ाव खोने के कारण होता है।`,
    comments: [
      {
        id: 'c-1',
        episode_id: 'ep-14',
        user_name: 'Ananya Sharma',
        user_email: 'ananya@example.com',
        user_avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
        rating: 5,
        content: 'This episode came at the exact right moment in my life. Tim & Chels, your insights on anxious attachment helped me realize how much I was seeking external validation.',
        likes_count: 34,
        created_at: '2026-08-07T14:20:00Z'
      },
      {
        id: 'c-2',
        episode_id: 'ep-14',
        user_name: 'Rohan Verma',
        user_email: 'rohan@example.com',
        user_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        rating: 5,
        content: 'Love the Hindi translation notes too! Truly a bilingual gem for Indian youth navigating modern dating.',
        likes_count: 19,
        created_at: '2026-08-07T18:45:00Z'
      }
    ]
  },
  {
    id: 'ep-13',
    title: 'रिश्तों में कम्यूनिकेशन और ओवरथिंकिंग (Communication & Overthinking)',
    episode_number: 13,
    slug: 'communication-and-overthinking-in-relationships',
    description: 'कैसे ओवरथिंकिंग आपके रिश्ते को प्रभावित करती है और टिम-चेल्स के साथ समझें सही कम्यूनिकेशन का तरीका। Special bilingual episode addressing mixed signals and emotional safety.',
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    audio_duration: 2100, // 35m
    cover_image: '/images/podcast_cover.jpg',
    language: 'hindi',
    tags: ['Communication', 'Hindi Special', 'Emotional Wellness'],
    publish_date: '2026-07-31T09:00:00Z',
    is_published: true,
    listens_count: 22800,
    transcript_en: `[00:00] Tim: Namaste and welcome to episode 13! Today we are discussing overthinking in modern relationships.
[00:40] Chels: Overthinking happens when communication takes a backseat. When you don’t express your feelings directly, your mind creates assumptions.`,
    transcript_hi: `[00:00] टिम: नमस्ते और एपिसोड 13 में आपका स्वागत है! आज हम मॉडर्न रिलेशनशिप्स में ओवरथिंकिंग पर चर्चा कर रहे हैं।
[00:40] चेल्स: जब बात करने में संकोच होता है, तब दिमाग में गलतफहमियां जन्म लेती हैं। इस एपिसोड में जानिए कैसे खुली बात करके आप अपने रिश्ते को सुरक्षित बना सकते हैं।`,
    comments: [
      {
        id: 'c-3',
        episode_id: 'ep-13',
        user_name: 'Priya Patel',
        user_email: 'priya@example.com',
        user_avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        rating: 5,
        content: 'हिंदी एपिसोड बहुत ही रिलेटेबल था! Tim and Chels explain things with so much warmth.',
        likes_count: 42,
        created_at: '2026-08-01T10:15:00Z'
      }
    ]
  },
  {
    id: 'ep-12',
    title: 'Expectations vs Reality in Modern Dating',
    episode_number: 12,
    slug: 'expectations-vs-reality-in-dating',
    description: 'Are social media aesthetics ruining your dating expectations? Tim & Chels discuss realistic romantic benchmarks, conflict resolution, and finding genuine partnership.',
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    audio_duration: 1650, // 27m 30s
    cover_image: '/images/tim_chels.jpg',
    language: 'bilingual',
    tags: ['Dating & Relationships', 'Communication'],
    publish_date: '2026-07-24T09:00:00Z',
    is_published: true,
    listens_count: 18900,
    transcript_en: `[00:00] Tim: Expectations can be the biggest thief of romantic joy if they are built on Instagram highlight reels instead of real emotional presence.`,
    transcript_hi: `[00:00] चेल्स: जब हम सोशल मीडिया के दिखावे से रिश्तों को तोलते हैं, तो असल जिंदगी के प्यारे पल छूट जाते हैं।`,
    comments: []
  },
  {
    id: 'ep-11',
    title: 'Dealing with Past Baggage & Healing Together',
    episode_number: 11,
    slug: 'dealing-with-past-baggage',
    description: 'How to bring your past heartbreaks into a new relationship without allowing previous hurts to sabotage present happiness.',
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    audio_duration: 1980, // 33m
    cover_image: '/images/podcast_cover.jpg',
    language: 'english',
    tags: ['Emotional Wellness', 'Self-Love'],
    publish_date: '2026-07-17T09:00:00Z',
    is_published: true,
    listens_count: 15600,
    transcript_en: `[00:00] Tim & Chels share how vulnerability builds safety when addressing trigger points.`,
    comments: []
  },
  {
    id: 'ep-10',
    title: 'शादी और भविष्य के फैसले (Marriage & Financial Compatibility)',
    episode_number: 10,
    slug: 'marriage-and-financial-compatibility',
    description: 'फाइनेंस और मैरिज कमिटमेंट पर खुल कर बात कैसे करें? Tim & Chels outline essential pre-marriage conversation frameworks for Indian couples.',
    audio_url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    audio_duration: 2400, // 40m
    cover_image: '/images/episode_1.jpg',
    language: 'hindi',
    tags: ['Marriage & Future', 'Hindi Special', 'Communication'],
    publish_date: '2026-07-10T09:00:00Z',
    is_published: true,
    listens_count: 31200,
    comments: []
  }
];

export const INITIAL_SUBSCRIBERS: Subscriber[] = [
  { id: 'sub-1', email: 'fan1@lovetalk.in', name: 'Aarav Mehta', subscribed_at: '2026-08-01T12:00:00Z' },
  { id: 'sub-2', email: 'meera@lovetalk.in', name: 'Meera Kapoor', subscribed_at: '2026-08-03T15:30:00Z' }
];

// Helper functions for persistent local storage database simulation
const STORAGE_KEY_EPISODES = 'lovetalk_episodes_v1';
const STORAGE_KEY_SUBSCRIBERS = 'lovetalk_subscribers_v1';

export function getStoredEpisodes(): Episode[] {
  if (typeof window === 'undefined') return INITIAL_EPISODES;
  const stored = localStorage.getItem(STORAGE_KEY_EPISODES);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY_EPISODES, JSON.stringify(INITIAL_EPISODES));
    return INITIAL_EPISODES;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return INITIAL_EPISODES;
  }
}

export function saveStoredEpisodes(episodes: Episode[]): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY_EPISODES, JSON.stringify(episodes));
  }
}

export function getStoredSubscribers(): Subscriber[] {
  if (typeof window === 'undefined') return INITIAL_SUBSCRIBERS;
  const stored = localStorage.getItem(STORAGE_KEY_SUBSCRIBERS);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY_SUBSCRIBERS, JSON.stringify(INITIAL_SUBSCRIBERS));
    return INITIAL_SUBSCRIBERS;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return INITIAL_SUBSCRIBERS;
  }
}

export function addSubscriber(email: string, name?: string): Subscriber {
  const current = getStoredSubscribers();
  const existing = current.find(s => s.email.toLowerCase() === email.toLowerCase());
  if (existing) return existing;

  const newSub: Subscriber = {
    id: `sub-${Date.now()}`,
    email,
    name,
    subscribed_at: new Date().toISOString()
  };
  const updated = [newSub, ...current];
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY_SUBSCRIBERS, JSON.stringify(updated));
  }
  return newSub;
}
