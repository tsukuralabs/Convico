export interface AppStoreLink {
  id: 'android' | 'ios';
  storeName: string;
  subtitle: string;
  url: string;
  isPlaceholder: boolean;
  deepLinkPrefix: string;
}

export interface SocialLink {
  id: 'x' | 'instagram' | 'youtube' | 'linkedin' | 'facebook' | 'discord' | 'reddit';
  label: string;
  url: string;
}

export const GOOGLE_PLAY_URL =
  'https://play.google.com/store/apps/details?id=in.convico&hl=en_IN';

export const APP_CONFIG = {
  appName: 'Convico',
  fullTitle: 'Convico: Live your story',
  developer: 'Convico.ai Nexus Labs Private Limited',
  cin: 'U62011OD2025PTC051911',
  recognition: 'DPIIT Recognised Startup · Startup India',
  registeredOffice: 'G. Udayagiri, Kandhamal, Odisha, 762100',
  copyrightYear: 2027,
  email: 'support@convico.in',
  supportEmail: 'support@convico.in',
  investorEmail: 'ayushman@convico.in',
  website: 'https://www.convico.in/',
  privacyUrl: 'https://www.convico.in/privacy-policy',
  tagline: 'Every reply changes the story.',
  subtitle: 'Interactive AI stories, roleplay, and story creation in English and Hinglish.',
  footerDescription:
    'Step inside interactive AI stories, shape what happens next, and create your own worlds with Vico AI Studio. Available in English and Roman Hinglish.',
  closingStatement: "Made for people who don't just follow stories — they live them.",
  isPrototypeSite: false,
  prototypeNotice:
    'Built by Convico.ai Nexus Labs Private Limited · Available on Google Play.',
  /**
   * Only add verified official social profile URLs here.
   * Empty by default so placeholder links are never rendered in the footer.
   */
  socialLinks: [] as SocialLink[],
  stores: {
    android: {
      id: 'android',
      storeName: 'Google Play',
      subtitle: 'Get it on Android',
      url: GOOGLE_PLAY_URL,
      isPlaceholder: false,
      deepLinkPrefix: GOOGLE_PLAY_URL,
    },
    ios: {
      id: 'ios',
      storeName: 'App Store',
      subtitle: 'Coming soon on iPhone',
      url: '#app-store-coming-soon',
      isPlaceholder: true,
      deepLinkPrefix: 'https://www.convico.in/',
    },
  } satisfies Record<'android' | 'ios', AppStoreLink>,
};

export function getStoreDeepLink(store: 'android' | 'ios', storySlug?: string): string {
  const base = APP_CONFIG.stores[store].deepLinkPrefix;
  if (!storySlug || store === 'ios') return base;
  const separator = base.includes('?') ? '&' : '?';
  return `${base}${separator}story=${encodeURIComponent(storySlug)}`;
}

export function buildGmailComposeUrl(
  to: string,
  subject?: string,
  body?: string
): string {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to });
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}
