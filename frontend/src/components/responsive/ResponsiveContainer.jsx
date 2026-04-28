import { Container, Box, useTheme, useMediaQuery } from '@mui/material';

const ResponsiveContainer = ({ 
  children, 
  maxWidth = 'lg',
  disableGutters = false,
  sx = {},
  ...props 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  // Responsive padding
  const getResponsivePadding = () => {
    if (disableGutters) return 0;
    
    if (isMobile) return theme.spacing(2);
    if (isTablet) return theme.spacing(3);
    return theme.spacing(4);
  };

  // Responsive max width
  const getResponsiveMaxWidth = () => {
    if (typeof maxWidth === 'string') {
      return maxWidth;
    }
    
    if (isMobile) return 'sm';
    if (isTablet) return 'md';
    return maxWidth;
  };

  return (
    <Container
      maxWidth={getResponsiveMaxWidth()}
      disableGutters={disableGutters}
      sx={{
        px: getResponsivePadding(),
        // Ensure full width on mobile
        width: isMobile ? '100%' : 'auto',
        // Responsive margins
        mx: 'auto',
        // Custom responsive breakpoints
        '@media (max-width: 600px)': {
          px: theme.spacing(1.5),
          mx: 0,
        },
        '@media (max-width: 400px)': {
          px: theme.spacing(1),
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Container>
  );
};

// Responsive section wrapper
export const ResponsiveSection = ({ 
  children, 
  py = { xs: 4, md: 6 },
  backgroundColor = 'transparent',
  fullWidth = false,
  sx = {},
  ...props 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      component="section"
      sx={{
        py,
        backgroundColor,
        width: fullWidth ? '100%' : 'auto',
        // Mobile-first responsive spacing
        '@media (max-width: 600px)': {
          py: typeof py === 'object' ? py.xs || 3 : 3,
        },
        '@media (max-width: 400px)': {
          py: 2,
        },
        ...sx,
      }}
      {...props}
    >
      {fullWidth ? (
        children
      ) : (
        <ResponsiveContainer>
          {children}
        </ResponsiveContainer>
      )}
    </Box>
  );
};

// Responsive spacing utility
export const ResponsiveSpacing = ({ 
  children, 
  spacing = { xs: 2, sm: 3, md: 4 },
  direction = 'vertical',
  sx = {},
  ...props 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  const getSpacing = () => {
    if (typeof spacing === 'object') {
      if (isMobile) return spacing.xs || 2;
      if (isTablet) return spacing.sm || 3;
      return spacing.md || 4;
    }
    return spacing;
  };

  const getMarginProperty = () => {
    if (direction === 'horizontal') return 'mx';
    if (direction === 'vertical') return 'my';
    return 'm';
  };

  return (
    <Box
      sx={{
        [getMarginProperty()]: theme.spacing(getSpacing()),
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

// Responsive text wrapper
export const ResponsiveText = ({ 
  children, 
  variant = 'body1',
  mobileVariant,
  tabletVariant,
  sx = {},
  ...props 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  const getVariant = () => {
    if (isMobile && mobileVariant) return mobileVariant;
    if (isTablet && tabletVariant) return tabletVariant;
    return variant;
  };

  return (
    <Box
      component="span"
      sx={{
        typography: getVariant(),
        // Responsive font sizes
        fontSize: {
          xs: theme.typography[getVariant()]?.fontSize,
          sm: theme.typography[variant]?.fontSize,
        },
        // Responsive line height for better mobile readability
        lineHeight: isMobile ? 1.5 : 'inherit',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

// Responsive image wrapper
export const ResponsiveImage = ({ 
  src, 
  alt, 
  aspectRatio = '16/9',
  objectFit = 'cover',
  borderRadius = 0,
  sx = {},
  ...props 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      sx={{
        width: '100%',
        aspectRatio,
        borderRadius: typeof borderRadius === 'number' ? theme.spacing(borderRadius) : borderRadius,
        overflow: 'hidden',
        // Mobile optimizations
        '@media (max-width: 600px)': {
          borderRadius: typeof borderRadius === 'number' ? theme.spacing(Math.max(0, borderRadius - 0.5)) : borderRadius,
        },
        ...sx,
      }}
      {...props}
    >
      <Box
        component="img"
        src={src}
        alt={alt}
        sx={{
          width: '100%',
          height: '100%',
          objectFit,
          display: 'block',
          // Improve image loading on mobile
          loading: 'lazy',
        }}
      />
    </Box>
  );
};

// Responsive stack with better mobile spacing
export const ResponsiveStack = ({ 
  children, 
  spacing = { xs: 2, md: 3 },
  direction = { xs: 'column', md: 'row' },
  sx = {},
  ...props 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const getSpacing = () => {
    if (typeof spacing === 'object') {
      return isMobile ? spacing.xs || 2 : spacing.md || 3;
    }
    return spacing;
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: typeof direction === 'object' 
          ? (isMobile ? direction.xs : direction.md)
          : direction,
        gap: theme.spacing(getSpacing()),
        // Mobile-specific adjustments
        '@media (max-width: 600px)': {
          flexDirection: 'column',
          gap: theme.spacing(typeof spacing === 'object' ? spacing.xs || 2 : 2),
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

export default ResponsiveContainer;
