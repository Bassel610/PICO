import { useState, useRef, useEffect } from 'react';
import { Box, Skeleton, useTheme, useMediaQuery } from '@mui/material';

const ResponsiveImage = ({
  src,
  alt,
  width,
  height,
  aspectRatio = '16/9',
  objectFit = 'cover',
  borderRadius = 0,
  lazy = true,
  placeholder = true,
  sizes = '(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw',
  srcSet,
  quality = 80,
  priority = false,
  onLoad,
  onError,
  sx = {},
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isInView, setIsInView] = useState(!lazy || priority);
  const imgRef = useRef(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (!lazy || priority || isInView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '50px', // Start loading 50px before the image enters viewport
        threshold: 0.1,
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [lazy, priority, isInView]);

  // Generate responsive srcSet if not provided
  const generateSrcSet = (baseSrc) => {
    if (srcSet) return srcSet;
    
    // For demo purposes, we'll use the same image with different quality parameters
    // In a real app, you'd have different sized images
    const breakpoints = [400, 800, 1200, 1600];
    return breakpoints
      .map(width => `${baseSrc}?w=${width}&q=${quality} ${width}w`)
      .join(', ');
  };

  const handleLoad = (e) => {
    setIsLoaded(true);
    onLoad?.(e);
  };

  const handleError = (e) => {
    setIsError(true);
    onError?.(e);
  };

  // Get responsive border radius
  const getResponsiveBorderRadius = () => {
    if (typeof borderRadius === 'number') {
      return isMobile ? Math.max(0, borderRadius - 0.5) : borderRadius;
    }
    return borderRadius;
  };

  // Container styles
  const containerStyles = {
    position: 'relative',
    width: width || '100%',
    height: height || 'auto',
    aspectRatio: !height ? aspectRatio : undefined,
    borderRadius: theme.spacing(getResponsiveBorderRadius()),
    overflow: 'hidden',
    backgroundColor: '#f5f5f5',
    ...sx,
  };

  // Image styles
  const imageStyles = {
    width: '100%',
    height: '100%',
    objectFit,
    display: 'block',
    transition: 'opacity 0.3s ease',
    opacity: isLoaded ? 1 : 0,
  };

  // Placeholder/skeleton styles
  const placeholderStyles = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    display: isLoaded ? 'none' : 'block',
  };

  // Error state styles
  const errorStyles = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    color: '#999',
    fontSize: '0.875rem',
    textAlign: 'center',
    padding: theme.spacing(2),
  };

  return (
    <Box ref={imgRef} sx={containerStyles} {...props}>
      {/* Main Image */}
      {isInView && !isError && (
        <Box
          component="img"
          src={src}
          alt={alt}
          srcSet={generateSrcSet(src)}
          sizes={sizes}
          loading={lazy && !priority ? 'lazy' : 'eager'}
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          sx={imageStyles}
        />
      )}

      {/* Placeholder/Skeleton */}
      {placeholder && !isLoaded && !isError && (
        <Box sx={placeholderStyles}>
          <Skeleton
            variant="rectangular"
            width="100%"
            height="100%"
            animation="wave"
            sx={{
              bgcolor: 'rgba(0, 0, 0, 0.06)',
              '&::after': {
                background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
              },
            }}
          />
        </Box>
      )}

      {/* Error State */}
      {isError && (
        <Box sx={errorStyles}>
          <Box>
            <Box sx={{ fontSize: '2rem', mb: 1 }}>📷</Box>
            <Box>Image not available</Box>
          </Box>
        </Box>
      )}

      {/* Loading Indicator for Priority Images */}
      {priority && !isLoaded && !isError && (
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 1,
          }}
        >
          <Box
            sx={{
              width: 24,
              height: 24,
              border: '2px solid #f3f3f3',
              borderTop: '2px solid var(--color-primary)',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              '@keyframes spin': {
                '0%': { transform: 'rotate(0deg)' },
                '100%': { transform: 'rotate(360deg)' },
              },
            }}
          />
        </Box>
      )}
    </Box>
  );
};

// Preset configurations for common use cases
export const ProductImage = (props) => (
  <ResponsiveImage
    aspectRatio="1"
    objectFit="cover"
    borderRadius={2}
    sizes="(max-width: 600px) 50vw, (max-width: 900px) 33vw, 25vw"
    {...props}
  />
);

export const HeroImage = (props) => (
  <ResponsiveImage
    aspectRatio="16/9"
    objectFit="cover"
    borderRadius={3}
    priority={true}
    sizes="100vw"
    {...props}
  />
);

export const AvatarImage = (props) => (
  <ResponsiveImage
    aspectRatio="1"
    objectFit="cover"
    borderRadius="50%"
    sizes="(max-width: 600px) 20vw, 10vw"
    {...props}
  />
);

export const ThumbnailImage = (props) => (
  <ResponsiveImage
    aspectRatio="1"
    objectFit="cover"
    borderRadius={1}
    sizes="(max-width: 600px) 15vw, 8vw"
    {...props}
  />
);

// Image gallery component with responsive grid
export const ImageGallery = ({ 
  images = [], 
  columns = { xs: 2, sm: 3, md: 4 },
  spacing = 2,
  onImageClick,
  ...props 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const getColumns = () => {
    if (isMobile) return columns.xs || 2;
    return columns.md || 4;
  };

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: `repeat(${getColumns()}, 1fr)`,
        gap: theme.spacing(spacing),
        ...props.sx,
      }}
      {...props}
    >
      {images.map((image, index) => (
        <ResponsiveImage
          key={index}
          src={image.src}
          alt={image.alt || `Image ${index + 1}`}
          aspectRatio="1"
          borderRadius={1}
          sx={{
            cursor: onImageClick ? 'pointer' : 'default',
            transition: 'transform 0.2s ease',
            '&:hover': onImageClick ? {
              transform: 'scale(1.02)',
            } : {},
          }}
          onClick={() => onImageClick?.(image, index)}
        />
      ))}
    </Box>
  );
};

export default ResponsiveImage;
