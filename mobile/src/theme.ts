import { Platform } from 'react-native';

export const palette = {
  background: '#0a0a0a',
  backgroundSoft: '#101010',
  surface: '#1a1a1a',
  input: '#1a1a1a',
  surfaceRaised: '#1f1f1f',
  surfaceWarm: 'rgba(255,107,53,0.10)',
  card: '#141414',
  border: '#262626',
  borderStrong: '#333333',
  text: '#ffffff',
  textSecondary: '#888888',
  muted: '#666666',
  dim: '#737373',
  orange: '#ff6b35',
  orangeDeep: '#f15f2b',
  orangeSoft: '#ff8c61',
  orangeTranslucent: 'rgba(255,107,53,0.05)',
  orangeGlow: 'rgba(255,107,53,0.30)',
  green: '#10b981',
  greenSoft: 'rgba(16,185,129,0.12)',
  yellow: '#f5c542',
  red: '#ef4444',
  teal: '#38cfc3',
  black: '#000000',
  white: '#ffffff',
};

export const gradients = {
  burn: [palette.orange, palette.orangeSoft] as const,
  action: [palette.orange, palette.orangeSoft] as const,
  mint: [palette.green, '#34d399'] as const,
  night: [palette.card, palette.surface] as const,
  coal: [palette.surface, palette.card] as const,
  achievement: [palette.card, palette.surface] as const,
  cardGlow: ['rgba(255,107,53,0.16)', palette.card] as const,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 12,
  xl: 16,
  pill: 999,
};

export const spacing = {
  xs: 4,
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  xxl: 36,
};

export const typefaces = {
  display: Platform.select({
    ios: 'Avenir Next',
    android: 'sans-serif',
    web: 'Inter, Avenir Next, Arial, sans-serif',
    default: 'sans-serif',
  }),
  body: Platform.select({
    ios: 'Avenir',
    android: 'sans-serif',
    web: 'Avenir, Helvetica Neue, sans-serif',
    default: 'sans-serif',
  }),
  mono: Platform.select({
    ios: 'Menlo',
    android: 'monospace',
    web: 'SFMono-Regular, Menlo, monospace',
    default: 'monospace',
  }),
};

export const shadows = {
  orange: Platform.select({
    web: { boxShadow: '0 18px 36px rgba(255, 107, 53, 0.22)' },
    ios: {
      shadowColor: palette.orange,
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.24,
      shadowRadius: 22,
    },
    android: { elevation: 8 },
    default: {},
  }),
  card: Platform.select({
    web: { boxShadow: '0 16px 32px rgba(0, 0, 0, 0.24)' },
    ios: {
      shadowColor: palette.black,
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.18,
      shadowRadius: 22,
    },
    android: { elevation: 4 },
    default: {},
  }),
};

export const cardShadow = Platform.select({
  ios: {
    shadowColor: palette.black,
    shadowOpacity: 0,
    shadowRadius: 0,
    shadowOffset: { width: 0, height: 0 },
  },
  android: {
    elevation: 0,
  },
  default: {},
});
