import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Button,
  IconButton,
  Grid,
  Rating,
  Chip,
  Stack,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Close,
  ShoppingCart,
  FavoriteBorder,
  Favorite,
  Add,
  Remove,
} from '@mui/icons-material';
import { useMainContext } from '@/store/MainContext';

const ProductDetailsDialog = ({ open, onClose, product }) => {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist, isInCart } = useMainContext();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  if (!product) return null;

  const isWishlisted = isInWishlist(product.id);
  const inCart = isInCart(product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const images = product.images || [product.image];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      fullScreen={isMobile}
      PaperProps={{
        sx: {
          borderRadius: isMobile ? 0 : 3,
          maxHeight: '90vh',
        }
      }}
    >
      {/* Header */}
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        p: 2,
        borderBottom: '1px solid var(--color-border-light)'
      }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Product Details
        </Typography>
        <IconButton onClick={onClose}>
          <Close />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: 0 }}>
        <Grid container>
          {/* Product Images */}
          <Grid item xs={12} md={6}>
            <Box sx={{ p: 3 }}>
              {/* Main Image */}
              <Box
                component="img"
                src={images[selectedImage]}
                alt={product.name}
                sx={{
                  width: '100%',
                  height: { xs: 250, md: 300 },
                  objectFit: 'cover',
                  borderRadius: 2,
                  mb: 2,
                }}
              />
              
              {/* Image Thumbnails */}
              {images.length > 1 && (
                <Stack direction="row" spacing={1} sx={{ overflowX: 'auto' }}>
                  {images.map((image, index) => (
                    <Box
                      key={index}
                      component="img"
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      onClick={() => setSelectedImage(index)}
                      sx={{
                        width: 60,
                        height: 60,
                        objectFit: 'cover',
                        borderRadius: 1,
                        cursor: 'pointer',
                        border: selectedImage === index ? '2px solid var(--color-primary)' : '2px solid transparent',
                        transition: 'border-color 0.2s',
                      }}
                    />
                  ))}
                </Stack>
              )}
            </Box>
          </Grid>

          {/* Product Info */}
          <Grid item xs={12} md={6}>
            <Box sx={{ p: 3 }}>
              {/* Product Name */}
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                {product.name}
              </Typography>

              {/* Rating */}
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <Rating value={product.rating} readOnly precision={0.1} />
                <Typography variant="body2" color="text.secondary">
                  ({product.rating})
                </Typography>
              </Stack>

              {/* Price */}
              <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                  ${product.price}
                </Typography>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        textDecoration: 'line-through', 
                        color: 'text.secondary' 
                      }}
                    >
                      ${product.originalPrice}
                    </Typography>
                    <Chip 
                      label={`${Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF`}
                      color="error"
                      size="small"
                    />
                  </>
                )}
              </Stack>

              {/* Product Tags */}
              <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
                <Chip label={product.category} color="primary" variant="outlined" />
                {product.organic && <Chip label="Organic" color="success" variant="outlined" />}
                {product.brand && <Chip label={product.brand} variant="outlined" />}
              </Stack>

              <Divider sx={{ my: 2 }} />

              {/* Description */}
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Description
              </Typography>
              <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.6 }}>
                {product.description}
              </Typography>

              {/* Product Details */}
              <Stack spacing={1} sx={{ mb: 3 }}>
                {product.weight && (
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Weight:</Typography>
                    <Typography variant="body2">{product.weight}</Typography>
                  </Stack>
                )}
                {product.origin && (
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Origin:</Typography>
                    <Typography variant="body2">{product.origin}</Typography>
                  </Stack>
                )}
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">Stock:</Typography>
                  <Typography variant="body2" color={product.stock > 0 ? 'success.main' : 'error.main'}>
                    {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
                  </Typography>
                </Stack>
              </Stack>

              <Divider sx={{ my: 2 }} />

              {/* Quantity Selector */}
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                  Quantity
                </Typography>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <IconButton 
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    size="small"
                  >
                    <Remove />
                  </IconButton>
                  <Typography variant="h6" sx={{ minWidth: 40, textAlign: 'center' }}>
                    {quantity}
                  </Typography>
                  <IconButton 
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= 10}
                    size="small"
                  >
                    <Add />
                  </IconButton>
                </Stack>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </DialogContent>

      {/* Actions */}
      <DialogActions sx={{ p: 3, borderTop: '1px solid var(--color-border-light)' }}>
        <Stack direction="row" spacing={2} sx={{ width: '100%' }}>
          <IconButton
            onClick={handleWishlistToggle}
            sx={{ 
              color: isWishlisted ? 'error.main' : 'text.secondary',
              '&:hover': { backgroundColor: 'error.light' }
            }}
          >
            {isWishlisted ? <Favorite /> : <FavoriteBorder />}
          </IconButton>
          
          <Button
            variant="contained"
            startIcon={<ShoppingCart />}
            onClick={handleAddToCart}
            disabled={!product.inStock || inCart}
            fullWidth
            sx={{
              backgroundColor: 'var(--color-primary)',
              py: 1.5,
              fontSize: '1rem',
              textTransform: 'none',
              '&:hover': {
                backgroundColor: 'var(--color-primary-dark)',
              },
            }}
          >
            {inCart ? 'Already in Cart' : `Add ${quantity} to Cart`}
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  );
};

export default ProductDetailsDialog;
