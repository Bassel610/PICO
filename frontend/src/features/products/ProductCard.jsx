import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  IconButton,
  Rating,
  Chip,
  Button,
  Stack,
  Skeleton,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  ShoppingCart as ShoppingCartIcon,
  Visibility as VisibilityIcon
} from '@mui/icons-material';
import { useMainContext } from '@/store/MainContext';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductDetailsDialog from './ProductDetailsDialog';

const ProductCard = ({ product, variant = 'default', loading = false }) => {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist, isInCart } = useMainContext();
  const navigate = useNavigate();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Responsive hooks
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  // If loading, show skeleton
  if (loading) {
    return (
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 3,
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        }}
      >
        <Skeleton variant="rectangular" height={200} />
        <CardContent sx={{ flexGrow: 1, p: 2 }}>
          <Skeleton variant="text" height={24} sx={{ mb: 1 }} />
          <Skeleton variant="text" height={20} width="60%" sx={{ mb: 1 }} />
          <Skeleton variant="text" height={20} width="40%" sx={{ mb: 2 }} />
          <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
            <Skeleton variant="rectangular" width={60} height={24} />
            <Skeleton variant="rectangular" width={80} height={24} />
          </Stack>
          <Skeleton variant="rectangular" height={36} />
        </CardContent>
      </Card>
    );
  }

  // If no product provided, return null
  if (!product) {
    return null;
  }

  const isWishlisted = isInWishlist(product.id);
  const inCart = isInCart(product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handleWishlistToggle = (e) => {
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleViewProduct = (e) => {
    e.stopPropagation();
    navigate(`/products/${product.id}`);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    setDialogOpen(true);
  };

  const discountPercentage = product.originalPrice > product.price 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <>
    <Card
      sx={{
        position: 'relative',
        borderRadius: 3,
        overflow: 'hidden',
        transition: 'all 0.3s ease-in-out',
        cursor: 'pointer',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        '&:hover': {
          transform: { xs: 'none', md: 'translateY(-8px)' },
          boxShadow: { xs: '0 4px 20px rgba(0,0,0,0.1)', md: '0 12px 40px rgba(0,0,0,0.15)' },
        },
        '&:active': {
          transform: { xs: 'scale(0.98)', md: 'translateY(-8px) scale(0.98)' },
        },
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleViewProduct}
    >
      {/* Discount Badge */}
      {discountPercentage > 0 && (
        <Chip
          label={`-${discountPercentage}%`}
          sx={{
            position: 'absolute',
            top: 12,
            left: 12,
            zIndex: 2,
            backgroundColor: 'var(--color-error)',
            color: 'white',
            fontWeight: 600,
            fontSize: '0.75rem',
          }}
        />
      )}

      {/* Stock Status */}
      {!product.inStock && (
        <Chip
          label="Out of Stock"
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            zIndex: 2,
            backgroundColor: 'var(--color-neutral-600)',
            color: 'white',
            fontWeight: 600,
            fontSize: '0.75rem',
          }}
        />
      )}

      {/* Wishlist Button */}
      <IconButton
        onClick={handleWishlistToggle}
        sx={{
          position: 'absolute',
          top: 12,
          right: discountPercentage > 0 ? 12 : product.inStock ? 12 : 120,
          zIndex: 2,
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)',
          color: isWishlisted ? 'var(--color-error)' : 'var(--color-neutral-600)',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: 'white',
            transform: 'scale(1.1)',
          },
        }}
      >
        {isWishlisted ? <FavoriteIcon /> : <FavoriteBorderIcon />}
      </IconButton>

      {/* Product Image */}
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        <CardMedia
          component="img"
          height="240"
          image={product.image}
          alt={product.name}
          onLoad={() => setImageLoaded(true)}
          sx={{
            transition: 'transform 0.3s ease',
            transform: isHovered ? 'scale(1.05)' : 'scale(1)',
            opacity: imageLoaded ? 1 : 0,
          }}
        />
        
        {/* Loading placeholder */}
        {!imageLoaded && (
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'var(--color-neutral-100)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Loading...
            </Typography>
          </Box>
        )}

        {/* Quick Actions Overlay */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
            padding: { xs: 1.5, md: 2 },
            transform: {
              xs: 'translateY(0)', // Always visible on mobile
              md: isHovered ? 'translateY(0)' : 'translateY(100%)'
            },
            transition: 'transform 0.3s ease',
            '@media (max-width: 600px)': {
              background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
            },
          }}
        >
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1}
            justifyContent="center"
            alignItems="center"
          >
            <IconButton
              onClick={handleQuickView}
              aria-label="Quick view"
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                color: 'var(--color-primary)',
                minWidth: { xs: '44px', md: 'auto' },
                minHeight: { xs: '44px', md: 'auto' },
                '&:hover': { backgroundColor: 'white' },
                '&:active': { transform: 'scale(0.95)' },
              }}
            >
              <VisibilityIcon />
            </IconButton>
            <Button
              variant="contained"
              startIcon={<ShoppingCartIcon />}
              onClick={handleAddToCart}
              disabled={!product.inStock || inCart}
              sx={{
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                minHeight: { xs: '44px', md: 'auto' },
                fontSize: { xs: '0.8rem', md: '0.875rem' },
                px: { xs: 2, md: 3 },
                width: { xs: '100%', sm: 'auto' },
                '&:hover': { backgroundColor: 'var(--color-primary-dark)' },
                '&:disabled': { backgroundColor: 'var(--color-neutral-400)' },
                '&:active': { transform: 'scale(0.95)' },
              }}
            >
              {inCart ? 'In Cart' : 'Add to Cart'}
            </Button>
          </Stack>
        </Box>
      </Box>

      {/* Product Info */}
      <CardContent sx={{ flexGrow: 1, p: 2 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 1,
            fontSize: '1rem',
            lineHeight: 1.3,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.name}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: 1.4,
          }}
        >
          {product.description}
        </Typography>

        {/* Rating */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Rating
            value={product.rating}
            precision={0.1}
            readOnly
            size="small"
            sx={{ mr: 1 }}
          />
          <Typography variant="body2" color="text.secondary">
            ({product.reviews})
          </Typography>
        </Box>

        {/* Price */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: 'var(--color-primary)',
                fontSize: '1.1rem',
              }}
            >
              ${product.price}
            </Typography>
            {product.originalPrice > product.price && (
              <Typography
                variant="body2"
                sx={{
                  textDecoration: 'line-through',
                  color: 'var(--color-text-secondary)',
                  fontSize: '0.85rem',
                }}
              >
                ${product.originalPrice}
              </Typography>
            )}
          </Box>
          
          {/* Category Badge */}
          <Chip
            label={product.category}
            size="small"
            sx={{
              backgroundColor: 'var(--color-secondary)',
              color: 'var(--color-primary)',
              fontWeight: 500,
              fontSize: '0.7rem',
            }}
          />
        </Box>
      </CardContent>
    </Card>

    {/* Product Details Dialog */}
    <ProductDetailsDialog
      open={dialogOpen}
      onClose={() => setDialogOpen(false)}
      product={product}
    />
  </>
  );
};

export default ProductCard;
