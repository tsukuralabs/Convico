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

export interface ChatMessage {
  id: string;
  sender: 'narrator' | 'character' | 'user';
  senderName?: string;
  text: string;
  timestamp: string;
}

export interface DemoTurnRule {
  keywords: string[];
  reply: string;
  narration?: string;
}

export interface DemoScenario {
  storyId: string;
  characterId: string;
  characterName: string;
  characterRole: string;
  characterPortrait: string;
  sceneTitle: string;
  settingLine: string;
  openingNarration: string;
  openingCharacterMessage: string;
  suggestedPromptsByTurn: string[][];
  turnResponses: Array<{
    narration?: string;
    defaultReply: string;
    keywordRules?: DemoTurnRule[];
  }>;
  closingNarration: string;
  closingCharacterLine: string;
  appContinuationNote: string;
  maxInteractiveTurns: number;
}

export interface DemoSessionState {
  storyId: string;
  storySlug: string;
  storyTitle: string;
  characterName: string;
  messages: ChatMessage[];
  turnIndex: number;
  completed: boolean;
  updatedAt: string;
}
