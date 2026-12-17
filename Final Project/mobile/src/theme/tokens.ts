/**
 * Activity 1 design tokens, mirrored for React Native (which has no CSS
 * custom properties). Values are copied from web/assets/css/tokens.css so
 * both clients share one visual language.
 */
export const colors = {
  sea50: '#ECF6F8', sea100: '#D2E9EE', sea300: '#7FB8C4', sea600: '#0E566A', sea700: '#0B4454', sea900: '#062530',
  gold50: '#FBF3E4', gold300: '#E0A44A', gold600: '#A96A16', gold700: '#8A5410', gold800: '#6B400C',
  white: '#FFFFFF', slate50: '#F7F9FA', slate100: '#EDF1F3', slate200: '#DCE3E7', slate500: '#6B7A82',
  slate600: '#46585F', slate700: '#3C484E', slate900: '#0B1B22', danger: '#B3261E', dangerSubtle: '#FBEDEC',
  // semantic (same names as --color-* in tokens.css)
  bg: '#FFFFFF', surface: '#F7F9FA', text: '#3C484E', textStrong: '#0B1B22', textMuted: '#46585F',
  primary: '#0E566A', primarySubtle: '#ECF6F8', accent: '#8A5410', accentSubtle: '#FBF3E4', border: '#DCE3E7', borderStrong: '#6B7A82'
} as const;

export const space = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32 } as const;
export const radius = { sm: 6, md: 10, lg: 16, pill: 999 } as const;
export const font = { display: 'serif', caption: 13, small: 14, body: 16, h3: 20, h2: 26, h1: 30 } as const;
export const TARGET_MIN = 44; // WCAG 2.5.5 touch target, same as --target-min
