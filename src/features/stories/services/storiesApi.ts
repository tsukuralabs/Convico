import type { GenreSlug, Story } from '../types/story.types';
import { STORIES } from '../data/storiesData';

const LIVE_STORIES_ENDPOINT = (import.meta.env.VITE_STORIES_API_URL as string | undefined)?.trim();

interface RemoteStoryCard {
  id?: string;
  slug?: string;
  title?: string;
  subtitle?: string;
  genre?: string;
  genres?: string[];
  language?: string;
  synopsis?: string;
  short_description?: string;
  cover_url?: string;
  cover_image?: string;
  hook?: string;
}

const VALID_GENRES: ReadonlySet<string> = new Set([
  'fantasy',
  'romance',
  'drama',
  'psychological-horror',
  'crime',
  'mystery',
  'thriller',
  'adventure',
  'sci-fi',
]);

function normalizeGenre(raw?: string): GenreSlug {
  const key = (raw || '').toLowerCase().trim().replace(/\s+/g, '-');
  if (key === 'horror') return 'psychological-horror';
  if (key === 'scifi' || key === 'sci_fi') return 'sci-fi';
  return VALID_GENRES.has(key) ? (key as GenreSlug) : 'drama';
}

function mapRemoteStory(item: RemoteStoryCard): Story | null {
  const title = (item.title || '').trim();
  const cover = (item.cover_url || item.cover_image || '').trim();
  if (!title || !cover) return null;

  const primaryGenre = normalizeGenre(item.genre || item.genres?.[0]);
  const slug =
    (item.slug || '').trim() ||
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  const desc = (item.short_description || item.synopsis || '').trim();

  return {
    id: item.id || `live-${slug}`,
    slug,
    title,
    subtitle: item.subtitle,
    languageHint: item.language || 'Hinglish / English',
    primaryGenre,
    genres: [primaryGenre],
    tags: [primaryGenre],
    shortDescription: desc || 'Interactive story available in the Convico Android app.',
    premise: desc || 'Step inside this interactive world on Convico.',
    openingHook: item.hook || 'Open this story on Convico to begin scene one.',
    setting: 'Interactive Convico Original',
    atmosphereNote: 'Dynamic scenes shaped by your choices',
    tone: 'Interactive · Serialized',
    coverImage: cover,
    accentHex: '#B892F2',
    isFeatured: false,
    isSamplePrototype: false,
    collectionTags: ['new-discoveries'],
    estimatedChapterPreview: 'Full story in Android app',
    characterIds: [],
    demoAvailable: false,
    sceneContext: 'Available to play right now on Google Play (in.convico).',
  };
}

let cachedStoriesPromise: Promise<Story[]> | null = null;

/**
 * Fetches live published stories when a public endpoint is configured via
 * VITE_STORIES_API_URL. Deduplicates concurrent/repeat requests with an
 * in-memory cache and falls back immediately to the curated real Convico
 * snapshot so the website renders instantaneously with zero auth/401 errors.
 */
export function fetchLiveStories(signal?: AbortSignal): Promise<Story[]> {
  if (!LIVE_STORIES_ENDPOINT) {
    return Promise.resolve(STORIES);
  }
  if (cachedStoriesPromise) {
    return cachedStoriesPromise;
  }

  cachedStoriesPromise = (async () => {
    try {
      const res = await fetch(LIVE_STORIES_ENDPOINT, {
        signal,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) return STORIES;

      const data: unknown = await res.json();
      const list = Array.isArray(data)
        ? data
        : data && typeof data === 'object' && Array.isArray((data as { stories?: unknown[] }).stories)
          ? (data as { stories: unknown[] }).stories
          : [];

      const mapped = list
        .map((entry) => (entry && typeof entry === 'object' ? mapRemoteStory(entry as RemoteStoryCard) : null))
        .filter((s): s is Story => s !== null);

      if (mapped.length === 0) return STORIES;

      // Keep curated interactive previews first, then append any additional live stories.
      const existingSlugs = new Set(STORIES.map((s) => s.slug));
      const extras = mapped.filter((s) => !existingSlugs.has(s.slug));
      return [...STORIES, ...extras];
    } catch {
      cachedStoriesPromise = null;
      return STORIES;
    }
  })();

  return cachedStoriesPromise;
}

export const CATALOG_STATS = {
  publishedLabel: '197+',
  totalCatalogLabel: '500+',
  languagesLabel: 'Hinglish & English',
} as const;
