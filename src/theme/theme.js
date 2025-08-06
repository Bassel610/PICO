import { createTheme } from '@mui/material/styles';
import { colorPalette } from './palette';

// Custom typography configuration
const typography = {
  fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  h1: {
    fontSize: '2.5rem',
    fontWeight: 700,
    lineHeight: 1.2,
    color: colorPalette.text.primary,
  },
  h2: {
    fontSize: '2rem',
    fontWeight: 600,
    lineHeight: 1.3,
    color: colorPalette.text.primary,
  },
  h3: {
    fontSize: '1.75rem',
    fontWeight: 600,
    lineHeight: 1.3,
    color: colorPalette.text.primary,
  },
  h4: {
    fontSize: '1.5rem',
    fontWeight: 500,
    lineHeight: 1.4,
    color: colorPalette.text.primary,
  },
  h5: {
    fontSize: '1.25rem',
    fontWeight: 500,
    lineHeight: 1.4,
    color: colorPalette.text.primary,
  },
  h6: {
    fontSize: '1rem',
    fontWeight: 500,
    lineHeight: 1.5,
    color: colorPalette.text.primary,
  },
  body1: {
    fontSize: '1rem',
    fontWeight: 400,
    lineHeight: 1.6,
    color: colorPalette.text.primary,
  },
  body2: {
    fontSize: '0.875rem',
    fontWeight: 400,
    lineHeight: 1.6,
    color: colorPalette.text.secondary,
  },
  button: {
    fontSize: '0.875rem',
    fontWeight: 500,
    textTransform: 'none',
    letterSpacing: '0.02em',
  },
  caption: {
    fontSize: '0.75rem',
    fontWeight: 400,
    lineHeight: 1.4,
    color: colorPalette.text.secondary,
  },
};

// Custom component overrides
const components = {
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 8,
        padding: '10px 24px',
        fontSize: '0.875rem',
        fontWeight: 500,
        textTransform: 'none',
        boxShadow: 'none',
        '&:hover': {
          boxShadow: `0 4px 12px ${colorPalette.shadow.medium}`,
        },
      },
      contained: {
        '&:hover': {
          boxShadow: `0 4px 12px ${colorPalette.shadow.brand}`,
        },
      },
      outlined: {
        borderWidth: '1.5px',
        '&:hover': {
          borderWidth: '1.5px',
        },
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: 12,
        boxShadow: `0 2px 8px ${colorPalette.shadow.light}`,
        '&:hover': {
          boxShadow: `0 4px 16px ${colorPalette.shadow.medium}`,
        },
      },
    },
  },
  MuiTextField: {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: 8,
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: colorPalette.primary.light,
          },
        },
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: 16,
        fontWeight: 500,
      },
    },
  },
  MuiAppBar: {
    styleOverrides: {
      root: {
        boxShadow: `0 2px 8px ${colorPalette.shadow.light}`,
      },
    },
  },
  MuiContainer: {
    styleOverrides: {
      root: {
        paddingLeft: '16px',
        paddingRight: '16px',
        '@media (max-width: 600px)': {
          paddingLeft: '12px',
          paddingRight: '12px',
        },
      },
    },
  },
  MuiGrid: {
    styleOverrides: {
      container: {
        '@media (max-width: 600px)': {
          margin: '0 -8px',
          width: 'calc(100% + 16px)',
        },
      },
      item: {
        '@media (max-width: 600px)': {
          paddingLeft: '8px',
          paddingRight: '8px',
        },
      },
    },
  },
  MuiFab: {
    styleOverrides: {
      root: {
        '@media (max-width: 600px)': {
          width: 48,
          height: 48,
        },
      },
    },
  },
};

// Enhanced breakpoints for responsive design
const breakpoints = {
  values: {
    xs: 0,      // Mobile phones
    sm: 600,    // Large phones / small tablets
    md: 900,    // Tablets
    lg: 1200,   // Small laptops
    xl: 1536,   // Large screens
    xxl: 1920,  // Extra large screens
  },
};

// Spacing configuration
const spacing = 8;

// Create the theme
export const theme = createTheme({
  palette: {
    primary: colorPalette.primary,
    secondary: colorPalette.secondary,
    success: colorPalette.success,
    warning: colorPalette.warning,
    error: colorPalette.error,
    info: colorPalette.info,
    background: {
      default: colorPalette.background.default,
      paper: colorPalette.background.paper,
    },
    text: colorPalette.text,
    grey: colorPalette.neutral,
  },
  typography,
  components,
  breakpoints,
  spacing,
  shape: {
    borderRadius: 8,
  },
  shadows: [
    'none',
    `0 1px 3px ${colorPalette.shadow.light}`,
    `0 2px 6px ${colorPalette.shadow.light}`,
    `0 3px 9px ${colorPalette.shadow.light}`,
    `0 4px 12px ${colorPalette.shadow.medium}`,
    `0 5px 15px ${colorPalette.shadow.medium}`,
    `0 6px 18px ${colorPalette.shadow.medium}`,
    `0 7px 21px ${colorPalette.shadow.medium}`,
    `0 8px 24px ${colorPalette.shadow.dark}`,
    `0 9px 27px ${colorPalette.shadow.dark}`,
    `0 10px 30px ${colorPalette.shadow.dark}`,
    `0 11px 33px ${colorPalette.shadow.dark}`,
    `0 12px 36px ${colorPalette.shadow.dark}`,
    `0 13px 39px ${colorPalette.shadow.dark}`,
    `0 14px 42px ${colorPalette.shadow.dark}`,
    `0 15px 45px ${colorPalette.shadow.dark}`,
    `0 16px 48px ${colorPalette.shadow.dark}`,
    `0 17px 51px ${colorPalette.shadow.dark}`,
    `0 18px 54px ${colorPalette.shadow.dark}`,
    `0 19px 57px ${colorPalette.shadow.dark}`,
    `0 20px 60px ${colorPalette.shadow.dark}`,
    `0 21px 63px ${colorPalette.shadow.dark}`,
    `0 22px 66px ${colorPalette.shadow.dark}`,
    `0 23px 69px ${colorPalette.shadow.dark}`,
    `0 24px 72px ${colorPalette.shadow.dark}`,
  ],
});

export default theme;
