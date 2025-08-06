// Responsive utility functions and breakpoints

// Custom breakpoints that match our design system
export const breakpoints = {
  xs: 0,
  sm: 600,
  md: 900,
  lg: 1200,
  xl: 1536,
  // Custom breakpoints
  mobile: 480,
  tablet: 768,
  desktop: 1024,
  wide: 1440,
};

// Media query helpers
export const mediaQueries = {
  up: (breakpoint) => `@media (min-width: ${breakpoints[breakpoint] || breakpoint}px)`,
  down: (breakpoint) => `@media (max-width: ${(breakpoints[breakpoint] || breakpoint) - 0.05}px)`,
  between: (start, end) => 
    `@media (min-width: ${breakpoints[start] || start}px) and (max-width: ${(breakpoints[end] || end) - 0.05}px)`,
  only: (breakpoint) => {
    const keys = Object.keys(breakpoints);
    const index = keys.indexOf(breakpoint);
    if (index === -1) return '';
    
    const nextBreakpoint = keys[index + 1];
    if (!nextBreakpoint) {
      return mediaQueries.up(breakpoint);
    }
    
    return mediaQueries.between(breakpoint, nextBreakpoint);
  },
};

// Responsive value helper
export const responsive = (values) => {
  if (typeof values !== 'object' || values === null) {
    return values;
  }

  const result = {};
  
  Object.entries(values).forEach(([breakpoint, value]) => {
    if (breakpoint === 'xs') {
      // Base value (no media query)
      Object.assign(result, value);
    } else {
      result[mediaQueries.up(breakpoint)] = value;
    }
  });

  return result;
};

// Spacing helpers for responsive design
export const spacing = {
  xs: 8,
  sm: 16,
  md: 24,
  lg: 32,
  xl: 40,
  xxl: 48,
};

export const responsiveSpacing = (size) => ({
  xs: spacing.xs,
  sm: spacing.sm,
  md: spacing[size] || spacing.md,
  lg: spacing[size] || spacing.lg,
  xl: spacing[size] || spacing.xl,
});

// Typography scale for responsive design
export const typographyScale = {
  mobile: {
    h1: { fontSize: '2rem', lineHeight: 1.2 },
    h2: { fontSize: '1.75rem', lineHeight: 1.3 },
    h3: { fontSize: '1.5rem', lineHeight: 1.3 },
    h4: { fontSize: '1.25rem', lineHeight: 1.4 },
    h5: { fontSize: '1.125rem', lineHeight: 1.4 },
    h6: { fontSize: '1rem', lineHeight: 1.5 },
    body1: { fontSize: '1rem', lineHeight: 1.6 },
    body2: { fontSize: '0.875rem', lineHeight: 1.6 },
    caption: { fontSize: '0.75rem', lineHeight: 1.5 },
  },
  tablet: {
    h1: { fontSize: '2.5rem', lineHeight: 1.2 },
    h2: { fontSize: '2rem', lineHeight: 1.3 },
    h3: { fontSize: '1.75rem', lineHeight: 1.3 },
    h4: { fontSize: '1.5rem', lineHeight: 1.4 },
    h5: { fontSize: '1.25rem', lineHeight: 1.4 },
    h6: { fontSize: '1.125rem', lineHeight: 1.5 },
    body1: { fontSize: '1rem', lineHeight: 1.6 },
    body2: { fontSize: '0.875rem', lineHeight: 1.6 },
    caption: { fontSize: '0.75rem', lineHeight: 1.5 },
  },
  desktop: {
    h1: { fontSize: '3rem', lineHeight: 1.2 },
    h2: { fontSize: '2.5rem', lineHeight: 1.3 },
    h3: { fontSize: '2rem', lineHeight: 1.3 },
    h4: { fontSize: '1.75rem', lineHeight: 1.4 },
    h5: { fontSize: '1.5rem', lineHeight: 1.4 },
    h6: { fontSize: '1.25rem', lineHeight: 1.5 },
    body1: { fontSize: '1rem', lineHeight: 1.6 },
    body2: { fontSize: '0.875rem', lineHeight: 1.6 },
    caption: { fontSize: '0.75rem', lineHeight: 1.5 },
  },
};

// Responsive typography helper
export const responsiveTypography = (variant) => ({
  ...typographyScale.mobile[variant],
  [mediaQueries.up('tablet')]: typographyScale.tablet[variant],
  [mediaQueries.up('desktop')]: typographyScale.desktop[variant],
});

// Grid system helpers
export const gridColumns = {
  xs: 1,
  sm: 2,
  md: 3,
  lg: 4,
  xl: 5,
};

export const responsiveGrid = (columns = gridColumns) => ({
  display: 'grid',
  gridTemplateColumns: `repeat(${columns.xs}, 1fr)`,
  gap: spacing.sm,
  [mediaQueries.up('sm')]: {
    gridTemplateColumns: `repeat(${columns.sm}, 1fr)`,
    gap: spacing.md,
  },
  [mediaQueries.up('md')]: {
    gridTemplateColumns: `repeat(${columns.md}, 1fr)`,
  },
  [mediaQueries.up('lg')]: {
    gridTemplateColumns: `repeat(${columns.lg}, 1fr)`,
    gap: spacing.lg,
  },
  [mediaQueries.up('xl')]: {
    gridTemplateColumns: `repeat(${columns.xl}, 1fr)`,
  },
});

// Container max widths
export const containerMaxWidths = {
  xs: '100%',
  sm: 600,
  md: 900,
  lg: 1200,
  xl: 1536,
};

// Responsive container helper
export const responsiveContainer = (maxWidth = 'lg') => ({
  width: '100%',
  maxWidth: containerMaxWidths[maxWidth] || maxWidth,
  marginLeft: 'auto',
  marginRight: 'auto',
  paddingLeft: spacing.sm,
  paddingRight: spacing.sm,
  [mediaQueries.up('sm')]: {
    paddingLeft: spacing.md,
    paddingRight: spacing.md,
  },
  [mediaQueries.up('md')]: {
    paddingLeft: spacing.lg,
    paddingRight: spacing.lg,
  },
});

// Touch target sizes (following accessibility guidelines)
export const touchTargets = {
  minimum: 44, // iOS minimum
  recommended: 48, // Material Design recommendation
  comfortable: 56, // Comfortable for most users
};

// Responsive touch targets
export const responsiveTouchTarget = (size = 'recommended') => ({
  minWidth: touchTargets[size],
  minHeight: touchTargets[size],
  [mediaQueries.down('sm')]: {
    minWidth: Math.max(touchTargets[size], touchTargets.minimum),
    minHeight: Math.max(touchTargets[size], touchTargets.minimum),
  },
});

// Z-index scale
export const zIndex = {
  hide: -1,
  auto: 'auto',
  base: 0,
  docked: 10,
  dropdown: 1000,
  sticky: 1100,
  banner: 1200,
  overlay: 1300,
  modal: 1400,
  popover: 1500,
  skipLink: 1600,
  toast: 1700,
  tooltip: 1800,
};

// Animation durations
export const animations = {
  fastest: '0.1s',
  fast: '0.2s',
  normal: '0.3s',
  slow: '0.5s',
  slowest: '0.8s',
};

// Responsive animation helper
export const responsiveAnimation = (duration = 'normal') => ({
  transition: `all ${animations[duration]} ease`,
  [mediaQueries.down('sm')]: {
    // Reduce animations on mobile for better performance
    transition: duration === 'normal' ? `all ${animations.fast} ease` : `all ${animations[duration]} ease`,
  },
});

// Device detection helpers (client-side only)
export const deviceDetection = {
  isMobile: () => typeof window !== 'undefined' && window.innerWidth < breakpoints.sm,
  isTablet: () => typeof window !== 'undefined' && 
    window.innerWidth >= breakpoints.sm && window.innerWidth < breakpoints.lg,
  isDesktop: () => typeof window !== 'undefined' && window.innerWidth >= breakpoints.lg,
  isTouchDevice: () => typeof window !== 'undefined' && 
    ('ontouchstart' in window || navigator.maxTouchPoints > 0),
  isRetina: () => typeof window !== 'undefined' && window.devicePixelRatio > 1,
};

// Responsive image helper
export const responsiveImage = {
  sizes: '(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw',
  loading: 'lazy',
  style: {
    width: '100%',
    height: 'auto',
    objectFit: 'cover',
  },
};

// Export all utilities
export default {
  breakpoints,
  mediaQueries,
  responsive,
  spacing,
  responsiveSpacing,
  typographyScale,
  responsiveTypography,
  gridColumns,
  responsiveGrid,
  containerMaxWidths,
  responsiveContainer,
  touchTargets,
  responsiveTouchTarget,
  zIndex,
  animations,
  responsiveAnimation,
  deviceDetection,
  responsiveImage,
};
