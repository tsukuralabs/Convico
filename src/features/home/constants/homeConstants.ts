import {
  BookMarked,
  BookOpen,
  Castle,
  Coins,
  Globe,
  Heart,
  Layers,
  Lock,
  Orbit,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface IconFeatureItem {
  icon: LucideIcon;
  label: string;
}

export interface ShowcaseGenreItem {
  slug: string;
  label: string;
  image: string;
  icon: LucideIcon;
  objectPosition?: string;
}

export interface InnovationCardItem {
  id: string;
  image: string;
  fallbackImage: string;
  alt: string;
  objectPosition: string;
}

export interface StudioExample {
  id: string;
  index: string;
  prompt: string;
  title: string;
  genre: string;
  language: string;
  image: string;
  openingLine: string;
  sceneMeta: string;
  tags: string[];
}

export const SHOWCASE_GENRES: ShowcaseGenreItem[] = [
  {
    slug: 'fantasy',
    label: 'Fantasy',
    image: '/images/hero-portal.webp',
    icon: Castle,
    objectPosition: 'center',
  },
  {
    slug: 'sci-fi',
    label: 'Sci-Fi',
    image: '/images/story-station-zero.webp',
    icon: Orbit,
    objectPosition: '75% center',
  },
  {
    slug: 'thriller',
    label: 'Thriller',
    image: '/images/genre-thriller.webp',
    icon: ShieldAlert,
    objectPosition: 'center',
  },
  {
    slug: 'romance',
    label: 'Romance',
    image: '/images/story-monsoon-letters.webp',
    icon: Heart,
    objectPosition: '78% center',
  },
];

export const INNOVATION_FEATURES: IconFeatureItem[] = [
  { icon: Layers, label: 'Interactive AI Story Worlds' },
  { icon: Sparkles, label: 'Persistent Story Memory' },
  { icon: BookMarked, label: 'Story Journal Continuity' },
  { icon: Lock, label: 'Vico AI Studio Creation' },
];

export const INNOVATION_SHOWCASE_CARDS: InnovationCardItem[] = [
  {
    id: 'story-darwaza',
    image: '/images/innovation-portal.webp',
    fallbackImage: '/images/story-darwaza.webp',
    alt: 'Lone silhouette before a luminous doorway inside a misty stone hall',
    objectPosition: 'center center',
  },
  {
    id: 'story-tomorrow',
    image: '/images/innovation-portrait.webp',
    fallbackImage: '/images/story-tomorrow.webp',
    alt: 'Contemplative young woman bathed in warm amber dusk light',
    objectPosition: 'center 25%',
  },
  {
    id: 'story-dragon',
    image: '/images/innovation-spire.webp',
    fallbackImage: '/images/story-dragon.webp',
    alt: 'Towering gothic sci-fi spire beneath a glowing ringed moon',
    objectPosition: 'center center',
  },
];

export const STUDIO_EXAMPLES: StudioExample[] = [
  {
    id: 'scifi',
    index: '01',
    prompt: 'A midnight metro that stops in 2049',
    title: 'Signal From Sector Four',
    genre: 'Sci-Fi',
    language: 'English',
    image: '/images/story-station-zero.webp',
    openingLine:
      '“Platform doors hiss open to an empty city. On the tunnel wall, a flickering beacon calls your name.”',
    sceneMeta: 'Subterranean Line · Year 2049',
    tags: ['Adaptive AI', 'Choice-Driven'],
  },
  {
    id: 'romance',
    index: '02',
    prompt: 'Baarish mein ek adhoora khat',
    title: 'Letters Left at Platform 3',
    genre: 'Romance',
    language: 'Hinglish',
    image: '/images/story-monsoon-letters.webp',
    openingLine:
      '“Bheegte hue bench par ek lifafa rakha hai. Andar likha tha — ‘Agar kal train na pakdo, to milna.’”',
    sceneMeta: 'Monsoon Dusk · Platform 3',
    tags: ['Hinglish Voice', 'Story Memory'],
  },
  {
    id: 'fantasy',
    index: '03',
    prompt: 'A boy who wakes the last dragon',
    title: 'Aakhri Dragon Ka Waris',
    genre: 'Fantasy',
    language: 'Hinglish',
    image: '/images/story-dragon.webp',
    openingLine:
      '“Pahaadon ke neeche kuch saans le raha hai. Har dhadkan ke saath aasman mein bijli chamakti hai.”',
    sceneMeta: 'Storm Valley · Ancient Keep',
    tags: ['Epic World', 'Live Dialogue'],
  },
];

export const EXPERIENCE_PILLS: IconFeatureItem[] = [
  { icon: Layers, label: 'Curated Story Genres' },
  { icon: Globe, label: 'English & Hinglish' },
  { icon: Coins, label: 'Moments at Your Pace' },
  { icon: BookOpen, label: 'Story Journal Memory' },
];

export const CTA_HIGHLIGHTS: IconFeatureItem[] = [
  { icon: Smartphone, label: 'Live on Android' },
  { icon: Globe, label: 'English & Hinglish' },
  { icon: ShieldCheck, label: 'Zero subscriptions' },
];
