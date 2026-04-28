import { useState, useEffect } from 'react';
import { useTheme } from '@mui/material/styles';
import { useMediaQuery } from '@mui/material';

// Custom hook for responsive design
export const useResponsive = () => {
  const theme = useTheme();
  
  const isXs = useMediaQuery(theme.breakpoints.only('xs'));
  const isSm = useMediaQuery(theme.breakpoints.only('sm'));
  const isMd = useMediaQuery(theme.breakpoints.only('md'));
  const isLg = useMediaQuery(theme.breakpoints.only('lg'));
  const isXl = useMediaQuery(theme.breakpoints.only('xl'));
  
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const isLargeScreen = useMediaQuery(theme.breakpoints.up('lg'));

  return {
    isXs,
    isSm,
    isMd,
    isLg,
    isXl,
    isMobile,
    isTablet,
    isDesktop,
    isLargeScreen,
    breakpoint: isXs ? 'xs' : isSm ? 'sm' : isMd ? 'md' : isLg ? 'lg' : 'xl',
  };
};

// Custom hook for screen orientation
export const useOrientation = () => {
  const [orientation, setOrientation] = useState(
    window.innerHeight > window.innerWidth ? 'portrait' : 'landscape'
  );

  useEffect(() => {
    const handleOrientationChange = () => {
      setOrientation(
        window.innerHeight > window.innerWidth ? 'portrait' : 'landscape'
      );
    };

    window.addEventListener('resize', handleOrientationChange);
    window.addEventListener('orientationchange', handleOrientationChange);

    return () => {
      window.removeEventListener('resize', handleOrientationChange);
      window.removeEventListener('orientationchange', handleOrientationChange);
    };
  }, []);

  return orientation;
};

// Custom hook for viewport dimensions
export const useViewport = () => {
  const [viewport, setViewport] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
    visualHeight: window.visualViewport?.height || window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
        visualHeight: window.visualViewport?.height || window.innerHeight,
      });
    };

    const handleVisualViewportChange = () => {
      setViewport(prev => ({
        ...prev,
        visualHeight: window.visualViewport?.height || window.innerHeight,
      }));
    };

    window.addEventListener('resize', handleResize);
    window.visualViewport?.addEventListener('resize', handleVisualViewportChange);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.visualViewport?.removeEventListener('resize', handleVisualViewportChange);
    };
  }, []);

  return viewport;
};

// Custom hook for touch device detection
export const useTouch = () => {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const checkTouch = () => {
      setIsTouch(
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        navigator.msMaxTouchPoints > 0
      );
    };

    checkTouch();
    window.addEventListener('touchstart', checkTouch, { once: true });

    return () => {
      window.removeEventListener('touchstart', checkTouch);
    };
  }, []);

  return isTouch;
};

// Custom hook for safe area insets
export const useSafeArea = () => {
  const [safeArea, setSafeArea] = useState({
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  });

  useEffect(() => {
    const updateSafeArea = () => {
      const computedStyle = getComputedStyle(document.documentElement);
      
      setSafeArea({
        top: parseInt(computedStyle.getPropertyValue('--safe-area-top') || '0'),
        bottom: parseInt(computedStyle.getPropertyValue('--safe-area-bottom') || '0'),
        left: parseInt(computedStyle.getPropertyValue('--safe-area-left') || '0'),
        right: parseInt(computedStyle.getPropertyValue('--safe-area-right') || '0'),
      });
    };

    updateSafeArea();
    window.addEventListener('resize', updateSafeArea);
    window.addEventListener('orientationchange', updateSafeArea);

    return () => {
      window.removeEventListener('resize', updateSafeArea);
      window.removeEventListener('orientationchange', updateSafeArea);
    };
  }, []);

  return safeArea;
};

// Custom hook for responsive values
export const useResponsiveValue = (values) => {
  const { breakpoint } = useResponsive();
  
  if (typeof values === 'object' && values !== null) {
    return values[breakpoint] || values.xs || values.sm || values.md || values.lg || values.xl;
  }
  
  return values;
};

// Custom hook for responsive spacing
export const useResponsiveSpacing = (spacing) => {
  const theme = useTheme();
  const { isMobile, isTablet } = useResponsive();
  
  if (typeof spacing === 'object') {
    if (isMobile) return theme.spacing(spacing.xs || spacing.mobile || 1);
    if (isTablet) return theme.spacing(spacing.sm || spacing.tablet || 2);
    return theme.spacing(spacing.md || spacing.desktop || 3);
  }
  
  return theme.spacing(spacing || 2);
};

// Custom hook for responsive grid columns
export const useResponsiveColumns = (columns) => {
  const { isMobile, isTablet } = useResponsive();
  
  if (typeof columns === 'object') {
    if (isMobile) return columns.xs || columns.mobile || 1;
    if (isTablet) return columns.sm || columns.tablet || 2;
    return columns.md || columns.desktop || 3;
  }
  
  return columns || 1;
};

// Custom hook for responsive font sizes
export const useResponsiveFontSize = (sizes) => {
  const { breakpoint } = useResponsive();
  
  const defaultSizes = {
    xs: '0.875rem',
    sm: '1rem',
    md: '1.125rem',
    lg: '1.25rem',
    xl: '1.5rem',
  };
  
  if (typeof sizes === 'object') {
    return sizes[breakpoint] || defaultSizes[breakpoint];
  }
  
  return sizes || defaultSizes[breakpoint];
};

// Custom hook for responsive container width
export const useResponsiveContainer = () => {
  const { isMobile, isTablet, isDesktop } = useResponsive();
  
  return {
    maxWidth: isMobile ? '100%' : isTablet ? '768px' : isDesktop ? '1200px' : '1536px',
    padding: isMobile ? '0 12px' : isTablet ? '0 16px' : '0 24px',
  };
};

export default useResponsive;
