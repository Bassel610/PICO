export const colorPalette = {
  primary: {
    main: '#A61A35',
    light: '#C94F65',
    dark: '#7A0D24',
    contrastText: '#FFFFFF',
  },

  secondary: {
    main: '#FDE9E9',
    light: '#FFF5F5',
    dark: '#FAC5C5',
    contrastText: '#7A0D24',
  },

  neutral: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
  },

  accent: {
    rose: '#E11D48',
    pink: '#F43F5E',
    red: '#DC2626',
    cranberry: '#9F1239',
  },

  success: { main: '#10B981', light: '#6EE7B7', dark: '#047857', contrastText: '#FFFFFF' },
  warning: { main: '#F59E0B', light: '#FCD34D', dark: '#B45309', contrastText: '#1E293B' },
  error: { main: '#EF4444', light: '#FCA5A5', dark: '#B91C1C', contrastText: '#FFFFFF' },
  info: { main: '#0EA5E9', light: '#7DD3FC', dark: '#0369A1', contrastText: '#FFFFFF' },

  background: {
    default: '#FFFFFF',
    paper: '#FFFFFF',
    light: '#FFF5F5',
    gradient: 'linear-gradient(135deg, #FFF5F5 0%, #FDE9E9 100%)',
    overlay: 'rgba(166, 26, 53, 0.08)',
  },

  text: {
    primary: '#0F172A',
    secondary: '#475569',
    disabled: '#94A3B8',
    brand: '#A61A35',
    light: '#FFFFFF',
  },

  icon: {
    primary: '#7A0D24',
    secondary: '#475569',
    light: '#94A3B8',
    brand: '#A61A35',
  },

  border: {
    light: '#E2E8F0',
    medium: '#CBD5E1',
    dark: '#64748B',
    brand: '#A61A35',
  },

  shadow: {
    light: 'rgba(15, 23, 42, 0.06)',
    medium: 'rgba(15, 23, 42, 0.10)',
    dark: 'rgba(15, 23, 42, 0.18)',
    brand: 'rgba(166, 26, 53, 0.22)',
  },
};

export const cssVariables = {
  '--color-primary': colorPalette.primary.main,
  '--color-primary-light': colorPalette.primary.light,
  '--color-primary-dark': colorPalette.primary.dark,
  '--color-secondary': colorPalette.secondary.main,
  '--color-secondary-light': colorPalette.secondary.light,
  '--color-secondary-dark': colorPalette.secondary.dark,
  '--color-background-light': colorPalette.background.light,
  '--color-text-primary': colorPalette.text.primary,
  '--color-text-secondary': colorPalette.text.secondary,
  '--color-text-brand': colorPalette.text.brand,
  '--color-icon-primary': colorPalette.icon.primary,
  '--color-icon-brand': colorPalette.icon.brand,
  '--color-border-light': colorPalette.border.light,
  '--color-border-brand': colorPalette.border.brand,
  '--color-success': colorPalette.success.main,
  '--color-warning': colorPalette.warning.main,
  '--color-error': colorPalette.error.main,
  '--color-info': colorPalette.info.main,
  '--shadow-light': colorPalette.shadow.light,
  '--shadow-medium': colorPalette.shadow.medium,
  '--shadow-brand': colorPalette.shadow.brand,
  '--gradient-background': colorPalette.background.gradient,
};
