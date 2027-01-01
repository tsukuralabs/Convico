export type Theme = 'light' | 'dark';

/**
 * Locked Convico Design System Tokens (Single Source of Truth)
 * Mirror of CSS custom properties in `src/index.css`.
 */
export const COLORS = {
  brand: {
    primary: '#B892F2',
    soft: '#C3A2F7',
    light: '#D4B8FF',
    pale: '#E2D1FF',
    mid: '#9B6EE0',
    dark: '#8B5FD6',
  },
  dark: {
    bg: '#09080C',
    surface: '#111017',
    surfaceElevated: '#15131E',
    borderSubtle: 'rgba(255, 255, 255, 0.08)',
    border: 'rgba(255, 255, 255, 0.12)',
    borderGlass: 'rgba(255, 255, 255, 0.22)',
    text: '#F4F2F8',
    textSecondary: 'rgba(244, 242, 248, 0.72)',
    textMuted: '#948FA6',
    ctaBg: '#FFFFFF',
    ctaHover: '#F3EEFC',
    ctaText: '#09080C',
    success: '#10B981',
  },
  light: {
    primary: '#BE26E4',
    primaryLight: '#D846FE',
    primaryDark: '#9312B8',
    bg: '#F3EDF9',
    surface: '#FAF7FE',
    border: '#DFD2F2',
    text: '#161122',
    textSecondary: '#433856',
    textMuted: '#726587',
    success: '#059669',
  },
} as const;

export const FONTS = {
  display: '"Cormorant Garamond", Georgia, serif',
  sans: '"Inter", system-ui, sans-serif',
  mono: '"Inter", system-ui, sans-serif',
  weights: {
    light: 300,
    regular: 400,
    medium: 500,
    semibold: 600,
  },
} as const;

export const TYPE_SCALE = {
  eyebrow: { size: '0.6875rem', lineHeight: '1.2', tracking: '0.22em', weight: 500 },
  caption: { size: '0.75rem', lineHeight: '1.4', tracking: '0.02em', weight: 500 },
  bodySm: { size: '0.84375rem', lineHeight: '1.6', tracking: '0', weight: 400 },
  body: { size: '0.9375rem', lineHeight: '1.65', tracking: '0', weight: 400 },
  bodyLg: { size: '1.03125rem', lineHeight: '1.65', tracking: '0', weight: 400 },
  h4: { size: '1.375rem', lineHeight: '1.2', tracking: '-0.01em', weight: 500 },
  h3: { size: 'clamp(1.625rem, 2.2vw, 2.125rem)', lineHeight: '1.1', tracking: '-0.015em', weight: 500 },
  h2: { size: 'clamp(2.25rem, 3.6vw, 3.5rem)', lineHeight: '1.02', tracking: '-0.015em', weight: 500 },
  h1: { size: 'clamp(3.25rem, 5.8vw, 5.25rem)', lineHeight: '0.98', tracking: '-0.02em', weight: 500 },
} as const;

export const SPACING = {
  unit: 4,
  px: {
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    8: 32,
    10: 40,
    12: 48,
    14: 56,
    16: 64,
    18: 72,
    20: 80,
    24: 96,
  },
  section: {
    sm: 'py-10 sm:py-12',
    md: 'py-12 sm:py-16 lg:py-18',
    lg: 'py-14 sm:py-16 lg:py-20',
  },
} as const;

export const LAYOUT = {
  containerMaxWidth: 1360,
  containerClass: 'mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12',
  headerHeight: 72,
} as const;

export const RADII = {
  sm: 12,
  md: 18,
  lg: 24,
  xl: 26,
  pill: 9999,
} as const;

export const lightTheme = {
  primary: COLORS.light.primary,
  primaryLight: COLORS.light.primaryLight,
  primaryDark: COLORS.light.primaryDark,
  bg: COLORS.light.bg,
  cardBg: COLORS.light.surface,
  cardBorder: COLORS.light.border,
  text: COLORS.light.text,
  textSecondary: COLORS.light.textSecondary,
  lightText: COLORS.light.textMuted,
  success: COLORS.light.success,
  statusBar: 'dark-content' as 'dark-content' | 'light-content',
};

export const darkTheme = {
  primary: COLORS.brand.primary,
  primaryLight: COLORS.brand.light,
  primaryDark: COLORS.brand.dark,
  bg: COLORS.dark.bg,
  cardBg: COLORS.dark.surface,
  cardBorder: COLORS.dark.border,
  text: COLORS.dark.text,
  textSecondary: COLORS.dark.textSecondary,
  lightText: COLORS.dark.textMuted,
  success: COLORS.dark.success,
  statusBar: 'light-content' as 'dark-content' | 'light-content',
};

export type ThemeColors = {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  bg: string;
  cardBg: string;
  cardBorder: string;
  text: string;
  textSecondary: string;
  lightText: string;
  success: string;
  statusBar: 'dark-content' | 'light-content';
};

export const getColors = (theme: Theme): ThemeColors => {
  return theme === 'light' ? lightTheme : darkTheme;
};
