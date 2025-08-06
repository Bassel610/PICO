import { useState, useRef, useEffect } from 'react';
import { Box, Skeleton, useTheme, useMediaQuery } from '@mui/material';

const OptimizedImage = ({
  src,
  alt,
  width,
  height,
  aspectRatio = '1/1',
  objectFit = 'cover',
  loading = 'lazy',
  placeholder = true,
  fallback,
  sizes,
  srcSet,
  onLoad,
  onError,
  sx = {},
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (!imgRef.current || loading !== 'lazy') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '50px', // Start loading 50px before the image comes into view
        threshold: 0.1,
      }
    );

    observer.observe(imgRef.current);

    return () => observer.disconnect();
  }, [loading]);

  const handleLoad = (event) => {
    setIsLoaded(true);
    onLoad?.(event);
  };

  const handleError = (event) => {
    setHasError(true);
    onError?.(event);
  };

  const getOptimizedSrc = () => {
    if (!src) return '';
    
    // If it's a URL, we could add query parameters for optimization
    // For now, return the original src
    return src;
  };

  const getResponsiveSizes = () => {
    if (sizes) return sizes;
    
    // Default responsive sizes
    return isMobile 
      ? '(max-width: 600px) 100vw, 50vw'
      : '(max-width: 900px) 50vw, 33vw';
  };

  const containerStyles = {
    position: 'relative',
    width: width || '100%',
    height: height || 'auto',
    aspectRatio: height ? 'auto' : aspectRatio,
    overflow: 'hidden',
    backgroundColor: 'var(--color-neutral-100)',
    ...sx,
  };

  const imageStyles = {
    width: '100%',
    height: '100%',
    objectFit,
    transition: 'opacity 0.3s ease, transform 0.3s ease',
    opacity: isLoaded ? 1 : 0,
    transform: isLoaded ? 'scale(1)' : 'scale(1.05)',
  };

  return (
    <Box ref={imgRef} sx={containerStyles} {...props}>
      {/* Placeholder/Skeleton */}
      {placeholder && !isLoaded && !hasError && (
        <Skeleton
          variant="rectangular"
          width="100%"
          height="100%"
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            backgroundColor: 'var(--color-neutral-100)',
            '&::after': {
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
            },
          }}
        />
      )}

      {/* Main Image */}
      {isInView && !hasError && (
        <img
          src={getOptimizedSrc()}
          srcSet={srcSet}
          sizes={getResponsiveSizes()}
          alt={alt}
          loading={loading}
          onLoad={handleLoad}
          onError={handleError}
          style={imageStyles}
          decoding="async"
        />
      )}

      {/* Fallback Image */}
      {hasError && fallback && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'var(--color-neutral-200)',
            color: 'var(--color-text-secondary)',
            fontSize: '0.875rem',
          }}
        >
          {typeof fallback === 'string' ? (
            <img
              src={fallback}
              alt={alt}
              style={{
                width: '100%',
                height: '100%',
                objectFit,
              }}
            />
          ) : (
            fallback
          )}
        </Box>
      )}

      {/* Error State */}
      {hasError && !fallback && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'var(--color-neutral-200)',
            color: 'var(--color-text-secondary)',
            fontSize: '0.875rem',
            textAlign: 'center',
            p: 2,
          }}
        >
          Image not available
        </Box>
      )}
    </Box>
  );
};

export default OptimizedImage;
