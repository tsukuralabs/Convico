import type { GenreSlug } from '../../stories/types/story.types';

export interface Character {
  id: string;
  slug: string;
  name: string;
  storyId: string;
  storySlug: string;
  storyTitle: string;
  genres: GenreSlug[];
  role: string;
  ageHint: string;
  personality: string;
  background: string;
  relationshipToNarrative: string;
  voiceNote: string;
  introDialogue: string;
  followUpLine: string;
  traits: string[];
  initials: string;
  accentHex: string;
  portraitImage: string;
  portraitPosition?: string;
  portraitMode: 'figure' | 'scene';
  demoAvailable: boolean;
}
