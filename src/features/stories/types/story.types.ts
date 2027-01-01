export type GenreSlug =
  | 'fantasy'
  | 'romance'
  | 'drama'
  | 'psychological-horror'
  | 'crime'
  | 'mystery'
  | 'thriller'
  | 'adventure'
  | 'sci-fi';

export interface Genre {
  slug: GenreSlug;
  name: string;
  tagline: string;
  experiencePrompt: string;
  description: string;
  accentHex: string;
  surfaceTint: string;
  borderTint: string;
  moodKeywords: string[];
  featuredImage: string;
}

export type StoryCollection =
  | 'new-discoveries'
  | 'fantasy-worlds'
  | 'dark-mysteries'
  | 'romantic-stories'
  | 'adventure-beyond';

export interface Story {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  languageHint?: string;
  primaryGenre: GenreSlug;
  genres: GenreSlug[];
  tags: string[];
  shortDescription: string;
  premise: string;
  openingHook: string;
  setting: string;
  atmosphereNote: string;
  tone: string;
  coverImage: string;
  accentHex: string;
  isHeroFeatured?: boolean;
  isFeatured: boolean;
  isSamplePrototype: boolean;
  collectionTags: StoryCollection[];
  estimatedChapterPreview: string;
  characterIds: string[];
  demoAvailable: boolean;
  sceneContext: string;
}
