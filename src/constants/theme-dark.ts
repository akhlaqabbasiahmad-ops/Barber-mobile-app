import { COLORS as LIGHT_COLORS } from './theme';

// Dark mode color palette - Barber Shop Dark Theme
export const DARK_COLORS = {
  // Primary colors - Classic Barber Shop Black/Gold (same as light)
  primary: '#1A1A1A',
  primaryLight: '#2D2D2D',
  primaryDark: '#0A0A0A',
  primarySoft: '#2D2D2D',
  
  // Secondary colors - Gold/Amber accents (same as light)
  secondary: '#D4AF37',
  secondaryLight: '#E5C563',
  secondaryDark: '#B8941F',
  secondarySoft: '#3D3419',
  
  // Accent colors - Rich burgundy/red (same as light)
  accent: '#8B1A1A',
  accentLight: '#A52A2A',
  accentDark: '#6B1515',
  accentSoft: '#2A1A1A',
  
  // Tertiary colors - Steel blue (same as light)
  tertiary: '#4A5568',
  tertiaryLight: '#718096',
  tertiaryDark: '#2D3748',
  tertiarySoft: '#1A1F2A',
  
  // Neutral colors - Dark theme grays
  white: '#FFFFFF',
  black: '#0A0A0A',
  gray: {
    25: '#0A0A0A',
    50: '#171717',
    100: '#262626',
    200: '#404040',
    300: '#525252',
    400: '#737373',
    500: '#A3A3A3',
    600: '#D4D4D4',
    700: '#E5E5E5',
    800: '#F5F5F5',
    900: '#FAFAFA',
  },
  
  // Status colors - Dark theme variants
  success: '#10B981',
  successLight: '#34D399',
  successSoft: '#0F2A1A',
  
  error: '#DC2626',
  errorLight: '#EF4444',
  errorSoft: '#2A1A1A',
  
  warning: '#F59E0B',
  warningLight: '#FBBF24',
  warningSoft: '#2A2410',
  
  info: '#3B82F6',
  infoLight: '#60A5FA',
  infoSoft: '#1A1F2A',
  
  // Background colors - Dark theme
  background: '#0A0A0A',
  backgroundSecondary: '#171717',
  surface: '#171717',
  surfaceSecondary: '#262626',
  card: '#1A1A1A',
  
  // Text colors - Dark theme
  text: {
    primary: '#FAFAFA',
    secondary: '#D4D4D4',
    tertiary: '#A3A3A3',
    disabled: '#737373',
    hint: '#525252',
    inverse: '#0A0A0A',
  },
  
  // Border colors - Dark theme
  border: '#262626',
  borderLight: '#404040',
  divider: '#525252',
  
  // Shadow colors - Dark theme
  shadow: 'rgba(0, 0, 0, 0.4)',
  shadowLight: 'rgba(0, 0, 0, 0.3)',
  shadowMedium: 'rgba(0, 0, 0, 0.5)',
  shadowDark: 'rgba(0, 0, 0, 0.7)',
  
  // Overlay colors - Dark theme
  overlay: 'rgba(0, 0, 0, 0.8)',
  overlayLight: 'rgba(0, 0, 0, 0.6)',
  overlayDark: 'rgba(0, 0, 0, 0.9)',
  
  // Rating colors (same as light)
  rating: '#D4AF37',
  ratingStar: '#B8941F',
  
  // Appointment status colors (same as light)
  pending: '#F59E0B',
  confirmed: '#3B82F6',
  inProgress: '#8B5CF6',
  completed: '#10B981',
  cancelled: '#DC2626',
  
  // Gradient colors - Dark theme variants
  gradient: {
    primary: ['#1A1A1A', '#0A0A0A'],
    secondary: ['#D4AF37', '#B8941F'],
    accent: ['#8B1A1A', '#6B1515'],
    classic: ['#1A1A1A', '#D4AF37'],
    elegant: ['#2D2D2D', '#1A1A1A'],
    warm: ['#D4AF37', '#8B1A1A'],
    dark: ['#171717', '#0A0A0A'],
    surface: ['#262626', '#171717'],
  },
  
  // Service category colors (same as light)
  categories: {
    haircut: '#1A1A1A',
    beard: '#4A5568',
    styling: '#D4AF37',
    shave: '#8B1A1A',
    coloring: '#DC2626',
    facial: '#10B981',
    treatment: '#3B82F6',
    package: '#8B5CF6',
  },
};

// Theme configuration
export type ThemeMode = 'light' | 'dark';

export interface Theme {
  mode: ThemeMode;
  colors: typeof LIGHT_COLORS;
  isDark: boolean;
}

export const createTheme = (mode: ThemeMode): Theme => ({
  mode,
  colors: mode === 'dark' ? DARK_COLORS : LIGHT_COLORS,
  isDark: mode === 'dark',
});

// Default themes
export const lightTheme = createTheme('light');
export const darkTheme = createTheme('dark');

// Theme context type
export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}
