import {
  Compass,
  Drama,
  Ghost,
  Heart,
  Orbit,
  Search,
  ShieldAlert,
  Sparkles,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { GenreSlug } from '../types/story.types';

export const GENRE_ICONS: Record<GenreSlug, LucideIcon> = {
  fantasy: Sparkles,
  romance: Heart,
  drama: Drama,
  'psychological-horror': Ghost,
  crime: ShieldAlert,
  mystery: Search,
  thriller: Zap,
  adventure: Compass,
  'sci-fi': Orbit,
};
