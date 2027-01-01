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
    image: '/images/showcase/fantasy.webp',
    icon: Castle,
    objectPosition: 'center 25%',
  },
  {
    slug: 'sci-fi',
    label: 'Sci-Fi',
    image: '/images/showcase/scifi.webp',
    icon: Orbit,
    objectPosition: 'center 28%',
  },
  {
    slug: 'thriller',
    label: 'Thriller',
    image: '/images/showcase/thriller.webp',
    icon: ShieldAlert,
    objectPosition: 'center 22%',
  },
  {
    slug: 'romance',
    label: 'Romance',
    image: '/images/showcase/romance.webp',
    icon: Heart,
    objectPosition: 'center 25%',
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
    fallbackImage: '/images/stories/maa-darwaza-mat-kholna.webp',
    alt: 'Meri Beti Ko Mat Jagana — eerie midnight horror original from Convico',
    objectPosition: 'center center',
  },
  {
    id: 'story-tomorrow',
    image: '/images/innovation-portrait.webp',
    fallbackImage: '/images/stories/fake-sun.webp',
    alt: 'Bina Naam Ka Khat — dramatic portrait from Convico Romance Original',
    objectPosition: 'center 25%',
  },
  {
    id: 'story-dragon',
    image: '/images/innovation-spire.webp',
    fallbackImage: '/images/stories/aakhri-dragon-ka-waaris.webp',
    alt: 'Saat Raajyon Ka Shraap — epic fantasy world from Convico Originals',
    objectPosition: 'center center',
  },
];

export const STUDIO_EXAMPLES: StudioExample[] = [
  {
    id: 'scifi',
    index: '01',
    prompt: 'A stolen pocket watch that rewinds midnight',
    title: 'Waqt Ka Chor',
    genre: 'Fantasy',
    language: 'Hinglish',
    image: '/images/showcase/waqt-ka-chor.webp',
    openingLine:
      '“Ghadi ki suiyan ulta chal rahi hain. Ek galti badalne ka waqt hai — magar har minute ek yaad le jaata hai.”',
    sceneMeta: 'Clocktower District · 11:59 PM',
    tags: ['Adaptive AI', 'Choice-Driven'],
  },
  {
    id: 'romance',
    index: '02',
    prompt: 'A truce marriage between rival houses',
    title: 'Shaadi Dushman Se',
    genre: 'Romance',
    language: 'Hinglish',
    image: '/images/showcase/romance.webp',
    openingLine:
      '“Keep your voice low on the balcony. Half the courtyard thinks this ring means peace.”',
    sceneMeta: 'Royal Courtyard · Monsoon Dusk',
    tags: ['Hinglish Voice', 'Story Memory'],
  },
  {
    id: 'fantasy',
    index: '03',
    prompt: 'A survivor trapped on a burning island',
    title: 'Crash Island Ka Gaddar',
    genre: 'Adventure',
    language: 'Hinglish',
    image: '/images/showcase/crash-island.webp',
    openingLine:
      '“Stop blaming the storm. The transmitter wire wasn’t torn — it was cut cleanly.”',
    sceneMeta: 'Volcanic Ridge · Day 2',
    tags: ['High Stakes', 'Live Dialogue'],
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
