/**
 * Configurable mobile application links for Convico.
 * Replace placeholder URLs and set `isPlaceholder: false` once live on stores.
 */
export interface AppStoreLink {
  id: 'android' | 'ios';
  storeName: string;
  subtitle: string;
  url: string;
  isPlaceholder: boolean;
  deepLinkPrefix: string;
}

export const APP_CONFIG = {
  appName: 'Convico',
  tagline: 'Stories continue in conversation.',
  isPrototypeSite: true,
  prototypeNotice:
    'Interactive website prototype — sample stories, simulated chats, and placeholder store links.',
  stores: {
    android: {
      id: 'android',
      storeName: 'Google Play',
      subtitle: 'Get it on Android',
      url: '#google-play-placeholder',
      isPlaceholder: true,
      deepLinkPrefix: 'https://play.google.com/store/apps/details?id=app.convico.placeholder',
    },
    ios: {
      id: 'ios',
      storeName: 'App Store',
      subtitle: 'Download on iPhone',
      url: '#app-store-placeholder',
      isPlaceholder: true,
      deepLinkPrefix: 'https://apps.apple.com/app/convico-placeholder',
    },
  } satisfies Record<'android' | 'ios', AppStoreLink>,
};

export function getStoreDeepLink(store: 'android' | 'ios', storySlug?: string): string {
  const base = APP_CONFIG.stores[store].deepLinkPrefix;
  if (!storySlug) return base;
  const separator = base.includes('?') ? '&' : '?';
  return `${base}${separator}story=${encodeURIComponent(storySlug)}`;
}
