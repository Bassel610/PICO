import { Box, Skeleton, Stack, useTheme, useMediaQuery } from '@mui/material';

const MobileOptimizedSkeleton = ({ variant = 'product', count = 6 }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  const getSkeletonHeight = () => {
    if (variant === 'product') {
      return isMobile ? 280 : isTablet ? 320 : 350;
    }
    if (variant === 'hero') {
      return isMobile ? 200 : isTablet ? 300 : 400;
    }
    return 200;
  };

  const getGridColumns = () => {
    if (isMobile) return 1;
    if (isTablet) return 2;
    return 3;
  };

  const ProductSkeleton = () => (
    <Box
      sx={{
        borderRadius: 3,
        overflow: 'hidden',
        backgroundColor: 'var(--color-neutral-50)',
        border: '1px solid var(--color-border-light)',
      }}
    >
      {/* Image Skeleton */}
      <Skeleton
        variant="rectangular"
        height={isMobile ? 180 : 200}
        sx={{
          backgroundColor: 'var(--color-neutral-100)',
        }}
      />
      
      {/* Content Skeleton */}
      <Box sx={{ p: { xs: 1.5, md: 2 } }}>
        {/* Title */}
        <Skeleton
          variant="text"
          height={isMobile ? 24 : 28}
          width="80%"
          sx={{ mb: 1 }}
        />
        
        {/* Description */}
        <Stack spacing={0.5} sx={{ mb: 2 }}>
          <Skeleton variant="text" height={16} width="100%" />
          <Skeleton variant="text" height={16} width="70%" />
        </Stack>
        
        {/* Rating */}
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
          <Skeleton variant="rectangular" width={80} height={16} />
          <Skeleton variant="text" width={40} height={16} />
        </Stack>
        
        {/* Price and Button */}
        <Stack 
          direction={{ xs: 'column', sm: 'row' }} 
          justifyContent="space-between" 
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={1}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <Skeleton variant="text" width={60} height={24} />
            <Skeleton variant="text" width={40} height={20} />
          </Stack>
          <Skeleton 
            variant="rectangular" 
            width={isMobile ? '100%' : 100} 
            height={isMobile ? 40 : 36}
            sx={{ borderRadius: 1 }}
          />
        </Stack>
      </Box>
    </Box>
  );

  const HeroSkeleton = () => (
    <Box
      sx={{
        borderRadius: { xs: 0, md: 3 },
        overflow: 'hidden',
        backgroundColor: 'var(--color-neutral-50)',
        position: 'relative',
      }}
    >
      <Skeleton
        variant="rectangular"
        height={getSkeletonHeight()}
        sx={{
          backgroundColor: 'var(--color-neutral-100)',
        }}
      />
      
      {/* Overlay Content Skeleton */}
      <Box
        sx={{
          position: 'absolute',
          bottom: { xs: 20, md: 40 },
          left: { xs: 16, md: 40 },
          right: { xs: 16, md: '50%' },
        }}
      >
        <Skeleton
          variant="text"
          height={isMobile ? 32 : 48}
          width="80%"
          sx={{ mb: 1, backgroundColor: 'rgba(255,255,255,0.3)' }}
        />
        <Skeleton
          variant="text"
          height={16}
          width="60%"
          sx={{ mb: 2, backgroundColor: 'rgba(255,255,255,0.2)' }}
        />
        <Skeleton
          variant="rectangular"
          width={isMobile ? '100%' : 120}
          height={isMobile ? 40 : 44}
          sx={{ 
            borderRadius: 2,
            backgroundColor: 'rgba(255,255,255,0.3)',
          }}
        />
      </Box>
    </Box>
  );

  const CardSkeleton = () => (
    <Box
      sx={{
        borderRadius: 2,
        p: 3,
        backgroundColor: 'var(--color-neutral-50)',
        border: '1px solid var(--color-border-light)',
      }}
    >
      <Stack spacing={2}>
        <Skeleton variant="text" height={24} width="70%" />
        <Stack spacing={1}>
          <Skeleton variant="text" height={16} width="100%" />
          <Skeleton variant="text" height={16} width="90%" />
          <Skeleton variant="text" height={16} width="60%" />
        </Stack>
        <Stack direction="row" spacing={2} alignItems="center">
          <Skeleton variant="circular" width={40} height={40} />
          <Box sx={{ flex: 1 }}>
            <Skeleton variant="text" height={16} width="50%" />
            <Skeleton variant="text" height={14} width="30%" />
          </Box>
        </Stack>
      </Stack>
    </Box>
  );

  if (variant === 'hero') {
    return <HeroSkeleton />;
  }

  if (variant === 'card') {
    return (
      <Stack spacing={3}>
        {Array.from({ length: count }).map((_, index) => (
          <CardSkeleton key={index} />
        ))}
      </Stack>
    );
  }

  // Default product grid skeleton
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)',
        },
        gap: { xs: 2, md: 3 },
      }}
    >
      {Array.from({ length: count }).map((_, index) => (
        <ProductSkeleton key={index} />
      ))}
    </Box>
  );
};

export default MobileOptimizedSkeleton;
