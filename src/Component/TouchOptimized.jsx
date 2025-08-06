import { Box, IconButton, Button, useTheme, useMediaQuery } from '@mui/material';
import { forwardRef } from 'react';

// Touch-optimized button with larger touch targets on mobile
export const TouchButton = forwardRef(({ 
  children, 
  size = 'medium',
  variant = 'contained',
  sx = {},
  ...props 
}, ref) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const getTouchSize = () => {
    if (isMobile) {
      switch (size) {
        case 'small': return { minHeight: 44, minWidth: 44, px: 2 };
        case 'large': return { minHeight: 56, minWidth: 120, px: 4 };
        default: return { minHeight: 48, minWidth: 80, px: 3 };
      }
    }
    return {};
  };

  return (
    <Button
      ref={ref}
      size={size}
      variant={variant}
      sx={{
        ...getTouchSize(),
        // Enhanced touch feedback
        transition: 'all 0.2s ease',
        '&:active': {
          transform: isMobile ? 'scale(0.98)' : 'none',
        },
        // Better spacing for touch
        '& .MuiButton-startIcon': {
          mr: isMobile ? 1.5 : 1,
        },
        '& .MuiButton-endIcon': {
          ml: isMobile ? 1.5 : 1,
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
});

TouchButton.displayName = 'TouchButton';

// Touch-optimized icon button
export const TouchIconButton = forwardRef(({ 
  children, 
  size = 'medium',
  sx = {},
  ...props 
}, ref) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const getTouchSize = () => {
    if (isMobile) {
      switch (size) {
        case 'small': return { width: 40, height: 40 };
        case 'large': return { width: 56, height: 56 };
        default: return { width: 48, height: 48 };
      }
    }
    return {};
  };

  return (
    <IconButton
      ref={ref}
      size={size}
      sx={{
        ...getTouchSize(),
        // Enhanced touch feedback
        transition: 'all 0.2s ease',
        '&:active': {
          transform: isMobile ? 'scale(0.95)' : 'none',
        },
        // Better visual feedback
        '&:hover': {
          backgroundColor: isMobile ? 'rgba(0, 0, 0, 0.04)' : undefined,
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </IconButton>
  );
});

TouchIconButton.displayName = 'TouchIconButton';

// Swipe-enabled container for mobile gestures
export const SwipeContainer = ({ 
  children, 
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  threshold = 50,
  sx = {},
  ...props 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  let startX = 0;
  let startY = 0;
  let endX = 0;
  let endY = 0;

  const handleTouchStart = (e) => {
    if (!isMobile) return;
    
    const touch = e.touches[0];
    startX = touch.clientX;
    startY = touch.clientY;
  };

  const handleTouchMove = (e) => {
    if (!isMobile) return;
    
    const touch = e.touches[0];
    endX = touch.clientX;
    endY = touch.clientY;
  };

  const handleTouchEnd = () => {
    if (!isMobile) return;

    const deltaX = endX - startX;
    const deltaY = endY - startY;
    const absDeltaX = Math.abs(deltaX);
    const absDeltaY = Math.abs(deltaY);

    // Determine swipe direction
    if (absDeltaX > threshold || absDeltaY > threshold) {
      if (absDeltaX > absDeltaY) {
        // Horizontal swipe
        if (deltaX > 0 && onSwipeRight) {
          onSwipeRight();
        } else if (deltaX < 0 && onSwipeLeft) {
          onSwipeLeft();
        }
      } else {
        // Vertical swipe
        if (deltaY > 0 && onSwipeDown) {
          onSwipeDown();
        } else if (deltaY < 0 && onSwipeUp) {
          onSwipeUp();
        }
      }
    }

    // Reset values
    startX = 0;
    startY = 0;
    endX = 0;
    endY = 0;
  };

  return (
    <Box
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      sx={{
        // Improve touch scrolling
        WebkitOverflowScrolling: 'touch',
        // Prevent text selection on touch
        userSelect: 'none',
        WebkitUserSelect: 'none',
        // Prevent callout on touch and hold
        WebkitTouchCallout: 'none',
        // Prevent zoom on double tap
        touchAction: 'manipulation',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

// Pull-to-refresh container
export const PullToRefresh = ({ 
  children, 
  onRefresh,
  threshold = 80,
  disabled = false,
  sx = {},
  ...props 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  let startY = 0;
  let currentY = 0;
  let isPulling = false;

  const handleTouchStart = (e) => {
    if (!isMobile || disabled) return;
    
    const touch = e.touches[0];
    startY = touch.clientY;
    isPulling = window.scrollY === 0;
  };

  const handleTouchMove = (e) => {
    if (!isMobile || disabled || !isPulling) return;
    
    const touch = e.touches[0];
    currentY = touch.clientY;
    
    const pullDistance = currentY - startY;
    
    if (pullDistance > 0 && window.scrollY === 0) {
      // Prevent default scroll behavior
      e.preventDefault();
      
      // Add visual feedback here if needed
      const pullRatio = Math.min(pullDistance / threshold, 1);
      // You can use pullRatio to show loading indicator
    }
  };

  const handleTouchEnd = () => {
    if (!isMobile || disabled || !isPulling) return;

    const pullDistance = currentY - startY;
    
    if (pullDistance > threshold && onRefresh) {
      onRefresh();
    }

    // Reset values
    startY = 0;
    currentY = 0;
    isPulling = false;
  };

  return (
    <Box
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      sx={{
        // Improve touch scrolling
        WebkitOverflowScrolling: 'touch',
        overscrollBehavior: 'contain',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

// Mobile-optimized input with better touch targets
export const TouchInput = forwardRef(({ 
  sx = {},
  ...props 
}, ref) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      component="input"
      ref={ref}
      sx={{
        // Larger touch targets on mobile
        minHeight: isMobile ? 48 : 40,
        fontSize: isMobile ? '16px' : '14px', // Prevent zoom on iOS
        padding: isMobile ? theme.spacing(1.5) : theme.spacing(1),
        // Better touch feedback
        '&:focus': {
          outline: `2px solid ${theme.palette.primary.main}`,
          outlineOffset: 2,
        },
        ...sx,
      }}
      {...props}
    />
  );
});

TouchInput.displayName = 'TouchInput';

// Haptic feedback utility (for supported devices)
export const triggerHapticFeedback = (type = 'light') => {
  if ('vibrate' in navigator) {
    switch (type) {
      case 'light':
        navigator.vibrate(10);
        break;
      case 'medium':
        navigator.vibrate(20);
        break;
      case 'heavy':
        navigator.vibrate(50);
        break;
      case 'success':
        navigator.vibrate([10, 50, 10]);
        break;
      case 'error':
        navigator.vibrate([50, 100, 50]);
        break;
      default:
        navigator.vibrate(10);
    }
  }
};

export default {
  TouchButton,
  TouchIconButton,
  SwipeContainer,
  PullToRefresh,
  TouchInput,
  triggerHapticFeedback,
};
