// Colors - Modern Barber Shop Palette
export const COLORS = {
  // Primary colors - Classic Barber Shop Black/Gold
  primary: '#1A1A1A', // Deep black
  primaryLight: '#2D2D2D',
  primaryDark: '#0A0A0A',
  primarySoft: '#F5F5F5',
  
  // Secondary colors - Gold/Amber accents
  secondary: '#D4AF37', // Classic gold
  secondaryLight: '#E5C563',
  secondaryDark: '#B8941F',
  secondarySoft: '#FFF8E7',
  
  // Accent colors - Rich burgundy/red
  accent: '#8B1A1A', // Barber pole red
  accentLight: '#A52A2A',
  accentDark: '#6B1515',
  accentSoft: '#FFE5E5',
  
  // Tertiary colors - Steel blue
  tertiary: '#4A5568',
  tertiaryLight: '#718096',
  tertiaryDark: '#2D3748',
  tertiarySoft: '#F7FAFC',
  
  // Neutral colors - Modern grays
  white: '#FFFFFF',
  black: '#0A0A0A',
  gray: {
    25: '#FCFCFC',
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  },
  
  // Status colors - Modern variants
  success: '#10B981',
  successLight: '#34D399',
  successSoft: '#ECFDF5',
  
  error: '#DC2626',
  errorLight: '#EF4444',
  errorSoft: '#FEF2F2',
  
  warning: '#F59E0B',
  warningLight: '#FBBF24',
  warningSoft: '#FFFBEB',
  
  info: '#3B82F6',
  infoLight: '#60A5FA',
  infoSoft: '#EFF6FF',
  
  // Background colors - Clean and modern
  background: '#FFFFFF',
  backgroundSecondary: '#FAFAFA',
  surface: '#FFFFFF',
  surfaceSecondary: '#F5F5F5',
  card: '#FFFFFF',
  
  // Text colors - Better contrast
  text: {
    primary: '#0A0A0A',
    secondary: '#525252',
    tertiary: '#737373',
    disabled: '#A3A3A3',
    hint: '#D4D4D4',
    inverse: '#FFFFFF',
  },
  
  // Border colors
  border: '#E5E5E5',
  borderLight: '#F5F5F5',
  divider: '#D4D4D4',
  
  // Shadow colors
  shadow: 'rgba(10, 10, 10, 0.1)',
  shadowLight: 'rgba(10, 10, 10, 0.05)',
  shadowMedium: 'rgba(10, 10, 10, 0.15)',
  shadowDark: 'rgba(10, 10, 10, 0.25)',
  
  // Overlay colors
  overlay: 'rgba(10, 10, 10, 0.6)',
  overlayLight: 'rgba(10, 10, 10, 0.4)',
  overlayDark: 'rgba(10, 10, 10, 0.8)',
  
  // Rating colors - Gold
  rating: '#D4AF37',
  ratingStar: '#B8941F',
  
  // Appointment status colors
  pending: '#F59E0B',
  confirmed: '#3B82F6',
  inProgress: '#8B5CF6',
  completed: '#10B981',
  cancelled: '#DC2626',
  
  // Gradient colors - Barber shop themed
  gradient: {
    primary: ['#1A1A1A', '#0A0A0A'],
    secondary: ['#D4AF37', '#B8941F'],
    accent: ['#8B1A1A', '#6B1515'],
    classic: ['#1A1A1A', '#D4AF37'], // Black to gold
    elegant: ['#2D2D2D', '#1A1A1A'],
    warm: ['#D4AF37', '#8B1A1A'],
  },
  
  // Service category colors - Barber shop services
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

// Typography
export const FONTS = {
  // Font families - Bold and strong for barber shop
  regular: 'System',
  medium: 'System',
  bold: 'System',
  light: 'System',
  
  // Font sizes
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },
  
  // Line heights
  lineHeights: {
    xs: 16,
    sm: 20,
    base: 24,
    lg: 28,
    xl: 32,
    '2xl': 36,
    '3xl': 40,
    '4xl': 44,
    '5xl': 56,
  },
};

// Spacing - Modern scale
export const SPACING = {
  px: 1,
  0.5: 2,
  1: 4,
  1.5: 6,
  2: 8,
  2.5: 10,
  3: 12,
  3.5: 14,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  11: 44,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
  28: 112,
  32: 128,
  36: 144,
  40: 160,
  44: 176,
  48: 192,
  52: 208,
  56: 224,
  60: 240,
  64: 256,
  72: 288,
  80: 320,
  96: 384,
  
  // Semantic spacing
  xs: 4,
  sm: 8,
  base: 16,
  md: 20,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
  '4xl': 80,
  '5xl': 96,
};

// Border radius - Modern rounded corners
export const RADIUS = {
  none: 0,
  xs: 2,
  sm: 4,
  base: 6,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  '3xl': 24,
  '4xl': 32,
  full: 9999,
  
  // Component specific
  button: 8,
  card: 12,
  input: 8,
  modal: 16,
  avatar: 9999,
  badge: 6,
  chip: 20,
};

// Shadows - Modern soft shadows
export const SHADOWS = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  xs: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },
  sm: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 3,
    elevation: 2,
  },
  base: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 4,
  },
  md: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
  },
  lg: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 15,
    elevation: 8,
  },
  xl: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 1,
    shadowRadius: 25,
    elevation: 12,
  },
  card: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
  button: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 4,
  },
  modal: {
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 16,
  },
};

// Layout
export const LAYOUT = {
  screen: {
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.base,
  },
  header: {
    height: 60,
  },
  tabBar: {
    height: 60,
  },
  card: {
    padding: SPACING.base,
    borderRadius: RADIUS.lg,
  },
  button: {
    height: 48,
    borderRadius: RADIUS.base,
  },
  input: {
    height: 48,
    borderRadius: RADIUS.base,
    paddingHorizontal: SPACING.base,
  },
};

// Animation
export const ANIMATION = {
  duration: {
    fast: 200,
    normal: 300,
    slow: 500,
  },
  easing: {
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
};

// Screen dimensions (will be set dynamically)
export const SCREEN = {
  width: 375, // Default, will be updated
  height: 667, // Default, will be updated
};

// API endpoints
export const API_ENDPOINTS = {
  BASE_URL: 'http://localhost:3000/api/v1',
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
    FORGOT_PASSWORD: '/auth/forgot-password',
    REFRESH_TOKEN: '/auth/refresh-token',
  },
  BARBERSHOPS: {
    GET_ALL: '/barbershops',
    GET_BY_ID: '/barbershops/:id',
    GET_NEARBY: '/barbershops/nearby',
    SEARCH: '/barbershops/search',
  },
  SERVICES: {
    GET_BY_BARBERSHOP: '/barbershops/:barbershopId/services',
    GET_BY_ID: '/services/:id',
    SEARCH: '/services/search',
    GET_CATEGORIES: '/services/categories',
  },
  APPOINTMENTS: {
    CREATE: '/appointments',
    GET_ALL: '/appointments',
    GET_BY_ID: '/appointments/:id',
    UPDATE_STATUS: '/appointments/:id/status',
    TRACK: '/appointments/:id/track',
  },
  USER: {
    GET_PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/profile',
    GET_ADDRESSES: '/user/addresses',
    ADD_ADDRESS: '/user/addresses',
    UPDATE_ADDRESS: '/user/addresses/:id',
    DELETE_ADDRESS: '/user/addresses/:id',
    GET_FAVORITES: '/user/favorites',
    ADD_FAVORITE: '/user/favorites',
    REMOVE_FAVORITE: '/user/favorites/:id',
  },
};

// Storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: '@auth_token',
  REFRESH_TOKEN: '@refresh_token',
  USER_DATA: '@user_data',
  CART_ITEMS: '@cart_items',
  ADDRESSES: '@addresses',
  FAVORITES: '@favorites',
  SEARCH_HISTORY: '@search_history',
  APP_SETTINGS: '@app_settings',
};
