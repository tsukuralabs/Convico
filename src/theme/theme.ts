export type Theme = 'light' | 'dark';

export const lightTheme = {
  primary: '#BE26E4',
  primaryLight: '#D846FE',
  primaryDark: '#9312B8',
  bg: '#F3EDF9',
  cardBg: '#FAF7FE',
  cardBorder: '#DFD2F2',
  text: '#161122',
  textSecondary: '#433856',
  lightText: '#726587',
  success: '#059669',
  statusBar: 'dark-content' as 'dark-content' | 'light-content',
};

export const darkTheme = {
  primary: '#B892F2',
  primaryLight: '#D4B8FF',
  primaryDark: '#8B5FD6',
  bg: '#09080C',
  cardBg: '#111017',
  cardBorder: 'rgba(255, 255, 255, 0.12)',
  text: '#F4F2F8',
  textSecondary: 'rgba(244, 242, 248, 0.72)',
  lightText: '#948FA6',
  success: '#10B981',
  statusBar: 'light-content' as 'dark-content' | 'light-content',
};

export type ThemeColors = typeof lightTheme;

export const getColors = (theme: Theme): ThemeColors => {
  return theme === 'light' ? lightTheme : darkTheme;
};
