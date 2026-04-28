// Touch and mobile interaction utilities

export const isTouchDevice = () => {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

export const isIOS = () => {
  return /iPad|iPhone|iPod/.test(navigator.userAgent);
};

export const isAndroid = () => {
  return /Android/.test(navigator.userAgent);
};

export const getViewportHeight = () => {
  // Handle mobile viewport height issues
  if (isIOS()) {
    return window.innerHeight;
  }
  return window.visualViewport?.height || window.innerHeight;
};

export const preventZoom = (element) => {
  // Prevent zoom on double tap for specific elements
  if (!element) return;
  
  let lastTouchEnd = 0;
  element.addEventListener('touchend', (event) => {
    const now = new Date().getTime();
    if (now - lastTouchEnd <= 300) {
      event.preventDefault();
    }
    lastTouchEnd = now;
  }, false);
};

export const addTouchFeedback = (element, options = {}) => {
  if (!element || !isTouchDevice()) return;

  const {
    activeClass = 'touch-active',
    duration = 150,
    scale = 0.95,
  } = options;

  let touchStartTime = 0;
  let touchActive = false;

  const addActiveState = () => {
    if (touchActive) return;
    touchActive = true;
    element.style.transform = `scale(${scale})`;
    element.style.transition = 'transform 0.1s ease';
    element.classList.add(activeClass);
  };

  const removeActiveState = () => {
    if (!touchActive) return;
    touchActive = false;
    element.style.transform = '';
    element.style.transition = 'transform 0.2s ease';
    element.classList.remove(activeClass);
  };

  element.addEventListener('touchstart', (e) => {
    touchStartTime = Date.now();
    addActiveState();
  }, { passive: true });

  element.addEventListener('touchend', () => {
    setTimeout(removeActiveState, duration);
  }, { passive: true });

  element.addEventListener('touchcancel', removeActiveState, { passive: true });
  element.addEventListener('touchmove', (e) => {
    // Remove active state if touch moves too far
    const touch = e.touches[0];
    const rect = element.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    
    if (x < 0 || x > rect.width || y < 0 || y > rect.height) {
      removeActiveState();
    }
  }, { passive: true });
};

export const optimizeScrolling = (element) => {
  if (!element) return;

  // Add momentum scrolling for iOS
  element.style.webkitOverflowScrolling = 'touch';
  element.style.overflowScrolling = 'touch';
};

export const handleSafeArea = () => {
  // Handle safe area insets for devices with notches
  const root = document.documentElement;
  
  if (CSS.supports('padding-top: env(safe-area-inset-top)')) {
    root.style.setProperty('--safe-area-top', 'env(safe-area-inset-top)');
    root.style.setProperty('--safe-area-bottom', 'env(safe-area-inset-bottom)');
    root.style.setProperty('--safe-area-left', 'env(safe-area-inset-left)');
    root.style.setProperty('--safe-area-right', 'env(safe-area-inset-right)');
  } else {
    root.style.setProperty('--safe-area-top', '0px');
    root.style.setProperty('--safe-area-bottom', '0px');
    root.style.setProperty('--safe-area-left', '0px');
    root.style.setProperty('--safe-area-right', '0px');
  }
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Swipe gesture detection
export class SwipeDetector {
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      threshold: 50, // minimum distance for swipe
      restraint: 100, // maximum distance perpendicular to swipe direction
      allowedTime: 300, // maximum time for swipe
      ...options
    };
    
    this.startX = 0;
    this.startY = 0;
    this.startTime = 0;
    
    this.init();
  }
  
  init() {
    this.element.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: true });
    this.element.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: true });
  }
  
  handleTouchStart(e) {
    const touch = e.touches[0];
    this.startX = touch.clientX;
    this.startY = touch.clientY;
    this.startTime = Date.now();
  }
  
  handleTouchEnd(e) {
    const touch = e.changedTouches[0];
    const endX = touch.clientX;
    const endY = touch.clientY;
    const endTime = Date.now();
    
    const elapsedTime = endTime - this.startTime;
    const distX = endX - this.startX;
    const distY = endY - this.startY;
    
    if (elapsedTime <= this.options.allowedTime) {
      if (Math.abs(distX) >= this.options.threshold && Math.abs(distY) <= this.options.restraint) {
        const direction = distX < 0 ? 'left' : 'right';
        this.onSwipe(direction, distX);
      } else if (Math.abs(distY) >= this.options.threshold && Math.abs(distX) <= this.options.restraint) {
        const direction = distY < 0 ? 'up' : 'down';
        this.onSwipe(direction, distY);
      }
    }
  }
  
  onSwipe(direction, distance) {
    // Override this method or pass callback in options
    if (this.options.onSwipe) {
      this.options.onSwipe(direction, distance);
    }
  }
  
  destroy() {
    this.element.removeEventListener('touchstart', this.handleTouchStart);
    this.element.removeEventListener('touchend', this.handleTouchEnd);
  }
}

// Initialize mobile optimizations
export const initMobileOptimizations = () => {

  // Handle safe area
  try {
    handleSafeArea();
  } catch (error) {
    // Silent fail in production
    if (import.meta.env.DEV) {
      console.error("❌ Error handling safe area:", error);
    }
  }
  
  // Prevent zoom on form inputs (iOS)
  if (isIOS()) {
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      if (input.style.fontSize === '' || parseFloat(input.style.fontSize) < 16) {
        input.style.fontSize = '16px';
      }
    });
  }
  
  // Add touch feedback to interactive elements
  const interactiveElements = document.querySelectorAll('button, .MuiButton-root, .MuiIconButton-root, .MuiChip-root');
  interactiveElements.forEach(element => {
    addTouchFeedback(element);
  });
  
  // Optimize scrolling containers
  const scrollContainers = document.querySelectorAll('.scroll-container, .MuiDrawer-paper');
  scrollContainers.forEach(container => {
    optimizeScrolling(container);
  });

};
