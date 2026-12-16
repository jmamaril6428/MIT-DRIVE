import { StyleSheet, Platform } from 'react-native';

export const colors = {
  background: '#FBF7EE',
  surface: '#F1EADB',
  card: '#FFFFFF',
  primaryText: '#173B35',
  bodyText: '#3A3A36',
  secondaryText: '#6E6A5E',
  brandForest: '#0E3B33',
  accentGold: '#F5D27E',
  accentGoldDark: '#C99A2E',
  hairline: '#E4DDCF',
  eyebrowTeal: '#2F6B5E',
} as const;

export type Category = 'Natural' | 'Historical' | 'Religious' | 'Cultural';

export const categoryColors: Record<Category, { background: string; text: string }> = {
  Natural: { background: '#DCEBE3', text: '#1F5C47' },
  Historical: { background: '#EFE2CC', text: '#7A5420' },
  Religious: { background: '#EADFEA', text: '#5E3A63' },
  Cultural: { background: '#F5DCCF', text: '#8A3D22' },
};

export const fonts = {
  serif: Platform.select({
    ios: 'Newsreader_400Regular',
    android: 'Newsreader_400Regular',
    web: 'Newsreader_400Regular',
    default: 'serif',
  }) as string,
  serifItalic: Platform.select({
    ios: 'Newsreader_400Regular_Italic',
    android: 'Newsreader_400Regular_Italic',
    web: 'Newsreader_400Regular_Italic',
    default: 'serif',
  }) as string,
  sans: Platform.select({
    ios: 'SourceSans3_400Regular',
    android: 'SourceSans3_400Regular',
    web: 'SourceSans3_400Regular',
    default: 'System',
  }) as string,
  sansSemiBold: Platform.select({
    ios: 'SourceSans3_600SemiBold',
    android: 'SourceSans3_600SemiBold',
    web: 'SourceSans3_600SemiBold',
    default: 'System',
  }) as string,
  // Fallbacks
  serifFallback: Platform.select({ ios: 'Georgia', android: 'serif', web: 'Georgia, serif', default: 'serif' }) as string,
  sansFallback: Platform.select({ ios: 'System', android: 'Roboto', web: 'Arial, sans-serif', default: 'System' }) as string,
};

export const typeScale = {
  display: { fontFamily: fonts.serif, fontSize: 44, lineHeight: 48 },
  displayItalic: { fontFamily: fonts.serifItalic, fontSize: 44, lineHeight: 48 },
  title: { fontFamily: fonts.serif, fontSize: 28, lineHeight: 34 },
  name: { fontFamily: fonts.serif, fontSize: 22, lineHeight: 28 },
  body: { fontFamily: fonts.sans, fontSize: 15, lineHeight: 22 },
  caption: { fontFamily: fonts.sans, fontSize: 13, lineHeight: 18 },
  eyebrow: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 11,
    lineHeight: 16,
    textTransform: 'uppercase' as const,
    letterSpacing: 1.5,
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
} as const;

export const sharedStyles = StyleSheet.create({
  primaryButton: {
    backgroundColor: colors.accentGold,
    borderRadius: radii.pill,
    height: 48,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  primaryButtonText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 15,
    color: colors.primaryText,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: colors.primaryText,
    borderRadius: radii.pill,
    height: 48,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 15,
    color: colors.primaryText,
  },
  hairline: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.hairline,
  },
});
