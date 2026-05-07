import { Platform } from 'react-native';

export const palette = {
  background: '#050505',
  backgroundSoft: '#0b0b0c',
  surface: '#111111',
  surfaceRaised: '#18181B',
  surfaceWarm: '#1c130d',
  card: '#18181B',
  border: '#27272A',
  borderStrong: '#3F3F46',
  text: '#FAFAFA',
  textSecondary: '#A1A1AA',
  muted: '#71717A',
  dim: '#52525B',
  orange: '#F97316',
  orangeDeep: '#EA580C',
  orangeSoft: '#F97316',
  green: '#22C55E',
  greenSoft: '#14532D',
  yellow: '#f5c542',
  red: '#ff4b4b',
  teal: '#38cfc3',
  black: '#000000',
  white: '#ffffff',
};

export const gradients = {
  burn: [palette.orange, palette.green] as const,
  action: [palette.orange, palette.orange] as const,
  mint: [palette.green, palette.greenSoft] as const,
  night: [palette.surface, palette.surface] as const,
  coal: [palette.surface, palette.surface] as const,
  achievement: [palette.surface, palette.surface] as const,
  cardGlow: [palette.surface, palette.surface] as const,
};

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 22,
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
