import { APP_CONFIG } from './appConfig';
import { buildGmailComposeUrl } from '../utils/mail';

export interface PrimaryNavItem {
  href: string;
  hash?: string;
  label: string;
  route?: boolean;
}

export interface FooterNavItem {
  label: string;
  to: string;
  /** Optional secondary line (e.g. email address for support links). */
  meta?: string;
  /** Marks external / mail links rendered with an anchor element instead of Router Link. */
  isExternal?: boolean;
  /** Opens external anchor in a new tab with security attributes. */
  openInNewTab?: boolean;
  ariaLabel?: string;
}

export interface FooterNavGroup {
  id: string;
  heading: string;
  items: FooterNavItem[];
}

export const PRIMARY_NAV_ITEMS: PrimaryNavItem[] = [
  { href: '/stories', label: 'Stories', route: true },
  { href: '/#vico-studio', hash: 'vico-studio', label: 'Vico Studio' },
  { href: '/#core-features', hash: 'core-features', label: 'Features' },
  { href: '/about', label: 'About', route: true },
];

export const FOOTER_NAV_GROUPS: FooterNavGroup[] = [
  {
    id: 'explore',
    heading: 'Explore',
    items: [
      { label: 'Discover Stories', to: '/stories' },
      { label: 'Vico AI Studio', to: '/#vico-studio' },
      { label: 'Core Features', to: '/#core-features' },
      { label: 'About Us', to: '/about' },
    ],
  },
  {
    id: 'contact',
    heading: 'Contact',
    items: [
      {
        label: 'Customer Support',
        to: buildGmailComposeUrl(APP_CONFIG.supportEmail),
        meta: APP_CONFIG.supportEmail,
        isExternal: true,
        openInNewTab: true,
        ariaLabel: `Email customer support at ${APP_CONFIG.supportEmail} via Gmail (opens in a new tab)`,
      },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  {
    id: 'legal',
    heading: 'Legal',
    items: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      // NOTE: /terms currently contains prototype copy and must be finalized by legal before launch.
      { label: 'Terms & Conditions', to: '/terms' },
      {
        label: 'Account Deletion',
        to: '/privacy-policy#data-retention-and-account-deletion',
        ariaLabel: 'Account Deletion instructions in Privacy Policy',
      },
    ],
  },
];
