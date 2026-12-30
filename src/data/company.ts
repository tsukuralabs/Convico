export interface CompanyPillar {
  index: string;
  title: string;
  description: string;
}

export const COMPANY_PILLARS: CompanyPillar[] = [
  {
    index: '01',
    title: 'Convico Originals',
    description:
      'Curated serialized AI fiction across Romance, Drama, Mystery, Thriller, Fantasy, and more — unfolding through scenes, chapters, and episodes.',
  },
  {
    index: '02',
    title: 'Persistent Story Memory & Journal',
    description:
      'Important events, conversations, and previous choices are remembered so your story stays continuous every time you return.',
  },
  {
    index: '03',
    title: 'Vico AI Studio',
    description:
      'Anyone can describe a premise, pick a genre and language, and turn their imagination into a playable story world with its own opening scene.',
  },
];

export const VISION_THEMES = [
  {
    label: 'The Format',
    title: 'From reading a page to living your version of it',
    body: 'Stories have evolved across print, cinema, and audio. Convico transforms interactive fiction into a conversation-first experience where suggested actions and custom replies genuinely steer the scene.',
  },
  {
    label: 'The Memory',
    title: 'Continuity that respects your journey',
    body: 'With persistent story memory and a built-in Story Journal, you revisit pivotal moments and return right where you left off without ever starting over.',
  },
  {
    label: 'The Creator Layer',
    title: 'English, Roman Hinglish, and your own worlds',
    body: 'Vico AI Studio puts world-building directly in readers’ hands. Describe a premise, choose your preferred language and genre, personalize the title and opening, and step directly inside.',
  },
];

export const TEAM_ROLE_SLOTS = [
  {
    role: 'Product & Experience Design',
    focus: 'Crafting the dialogue-first storytelling rhythm, visual identity, and mobile experience.',
    status: 'Convico.ai Nexus Labs Private Limited',
  },
  {
    role: 'Narrative & Originals Team',
    focus: 'Developing Convico Originals across Romance, Drama, Mystery, Thriller, Fantasy, and Roman Hinglish fiction.',
    status: 'Convico.ai Nexus Labs Private Limited',
  },
  {
    role: 'AI & Platform Engineering',
    focus: 'Building persistent story memory, Story Journal continuity, and the Vico AI Studio creator engine on Android.',
    status: 'Convico.ai Nexus Labs Private Limited',
  },
  {
    role: 'Community & Partnerships',
    focus: 'Working with storytellers, creators, and partners who want to bring interactive fiction to millions of readers.',
    status: 'Contact: info@convico.in',
  },
];

export const INVESTOR_NOTES = [
  {
    title: 'Live Product on Google Play',
    detail:
      'Convico: Live your story (in.convico) is developed by Convico.ai Nexus Labs Private Limited and live on Android with Convico Originals, Vico AI Studio, persistent story memory, and English & Roman Hinglish support.',
  },
  {
    title: 'Product Thesis',
    detail:
      'Mobile readers already live inside conversational interfaces. Convico combines curated interactive fiction with AI-powered custom replies and user-created worlds — monetized through flexible, non-expiring Moments packs instead of auto-renewing subscriptions.',
  },
  {
    title: 'Direct Conversations',
    detail:
      'Investors and partners interested in walkthroughs, creative collaborations, or roadmap briefings can reach us directly at info@convico.in or through the enquiry form below.',
  },
];
