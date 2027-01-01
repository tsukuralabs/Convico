import { BookMarked, Layers, Sparkles, Wand2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { APP_CONFIG } from '../../../config/appConfig';

export interface CorePillar {
  index: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export const ABOUT_CORE_PILLARS: CorePillar[] = [
  {
    index: '01',
    icon: Layers,
    title: 'Convico Originals',
    description:
      'Curated serialized AI fiction across Romance, Drama, Mystery, Thriller, Fantasy, and beyond — designed to unfold through chapters, scenes, and living conversations.',
  },
  {
    index: '02',
    icon: Wand2,
    title: 'Vico AI Studio',
    description:
      'Anyone can turn a one-line idea into an interactive story universe. Pick your genre and language, personalize the opening scene, and step straight inside.',
  },
  {
    index: '03',
    icon: BookMarked,
    title: 'Persistent Memory & Story Journal',
    description:
      'Every pivotal event, decision, and dialogue carries forward so you can revisit key moments and resume your journey without ever starting over.',
  },
  {
    index: '04',
    icon: Sparkles,
    title: 'Moments at Your Own Pace',
    description:
      'Daily story access plus optional one-time packs (80 to 2,950 Moments). One Moment equals one saved scene — never expires, with zero auto-renewing subscriptions.',
  },
];

export const ABOUT_SNAPSHOT_STATS = [
  { label: 'Languages', value: 'EN + Hinglish', sub: 'Natural English & Roman Hinglish' },
  { label: 'Moments Packs', value: '80 – 2,950', sub: 'One-time · Never expire' },
  { label: 'Subscriptions', value: 'Zero', sub: 'No auto-renewal ever' },
  { label: 'Platform', value: 'Google Play', sub: 'Live on Android (in.convico)' },
];

export const ABOUT_EXPLORE_LINKS = [
  { to: '/vision', label: 'Our Vision', detail: 'Where interactive storytelling is headed.' },
  { to: '/team', label: 'Our Team', detail: 'The disciplines behind Convico.' },
  { to: '/investors', label: 'Investors', detail: 'Product thesis and walkthrough requests.' },
  { to: '/contact', label: 'Contact Us', detail: 'Collaborations, press, and support.' },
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
    status: APP_CONFIG.developer,
  },
  {
    role: 'Narrative & Originals Team',
    focus: 'Developing Convico Originals across Romance, Drama, Mystery, Thriller, Fantasy, and Roman Hinglish fiction.',
    status: APP_CONFIG.developer,
  },
  {
    role: 'AI & Platform Engineering',
    focus: 'Building persistent story memory, Story Journal continuity, and the Vico AI Studio creator engine on Android.',
    status: APP_CONFIG.developer,
  },
  {
    role: 'Community & Partnerships',
    focus: 'Working with storytellers, creators, and partners who want to bring interactive fiction to millions of readers.',
    status: `Contact: ${APP_CONFIG.supportEmail}`,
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
      `Investors and partners interested in walkthroughs, creative collaborations, or roadmap briefings can reach us directly at ${APP_CONFIG.investorEmail} or through the enquiry form below.`,
  },
];
