// Professional Color Palette for Pico E-commerce
// Based on existing brand colors with extended palette for comprehensive UI

export const colorPalette = {
  // Primary Brand Colors
  primary: {
    main: '#A61A35',        // Main brand red
    light: '#D63A5A',       // Lighter variant for hover states
    dark: '#7A1428',        // Darker variant for active states
    contrastText: '#FFFFFF',
  },
  
  // Secondary Colors
  secondary: {
    main: '#FDE9E9',        // Light pink/rose
    light: '#FEF5F5',       // Very light background
    dark: '#F5C2C2',        // Darker rose for borders
    contrastText: '#A61A35',
  },
  
  // Neutral Colors
  neutral: {
    50: '#FAFAFA',          // Lightest gray
    100: '#F5F5F5',         // Very light gray
    200: '#EEEEEE',         // Light gray
    300: '#E0E0E0',         // Medium light gray
    400: '#BDBDBD',         // Medium gray
    500: '#9E9E9E',         // Base gray
    600: '#757575',         // Dark gray
    700: '#616161',         // Darker gray
    800: '#424242',         // Very dark gray
    900: '#212121',         // Darkest gray
  },
  
  // Accent Colors
  accent: {
    green: '#4CAF50',       // Success/Fresh
    orange: '#FF9800',      // Warning/Seasonal
    blue: '#2196F3',        // Info/Trust
    purple: '#9C27B0',      // Premium/Special
  },
  
  // Semantic Colors
  success: {
    main: '#4CAF50',
    light: '#81C784',
    dark: '#388E3C',
    contrastText: '#FFFFFF',
  },
  
  warning: {
    main: '#FF9800',
    light: '#FFB74D',
    dark: '#F57C00',
    contrastText: '#FFFFFF',
  },
  
  error: {
    main: '#F44336',
    light: '#E57373',
    dark: '#D32F2F',
    contrastText: '#FFFFFF',
  },
  
  info: {
    main: '#2196F3',
    light: '#64B5F6',
    dark: '#1976D2',
    contrastText: '#FFFFFF',
  },
  
  // Background Colors
  background: {
    default: '#FFFFFF',
    paper: '#FFFFFF',
    light: '#FDE9E9',       // Light brand background
    gradient: 'linear-gradient(135deg, #FDFCFC 0%, #FDE9E9 100%)',
    overlay: 'rgba(166, 26, 53, 0.1)',
  },
  
  // Text Colors
  text: {
    primary: '#212121',     // Main text
    secondary: '#757575',   // Secondary text
    disabled: '#BDBDBD',    // Disabled text
    brand: '#A61A35',       // Brand colored text
    light: '#FFFFFF',       // Light text for dark backgrounds
  },
  
  // Icon Colors
  icon: {
    primary: '#55171B',     // Existing icon color
    secondary: '#757575',
    light: '#BDBDBD',
    brand: '#A61A35',
  },
  
  // Border Colors
  border: {
    light: '#E0E0E0',
    medium: '#BDBDBD',
    dark: '#757575',
    brand: '#A61A35',
  },
  
  // Shadow Colors
  shadow: {
    light: 'rgba(0, 0, 0, 0.1)',
    medium: 'rgba(0, 0, 0, 0.15)',
    dark: 'rgba(0, 0, 0, 0.25)',
    brand: 'rgba(166, 26, 53, 0.2)',
  },
};

// CSS Custom Properties for easy access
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
