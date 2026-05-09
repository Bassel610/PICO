import { useState } from 'react';
import { Dialog, DialogContent, Grid, useTheme, useMediaQuery } from '@mui/material';
import { useProductActions } from '@/hooks/useProductActions';
import ProductDetailsHeader from './ProductDetailsHeader';
import ProductGallery from './ProductGallery';
import ProductDetailsBody from './ProductDetailsBody';
import ProductDetailsActions from './ProductDetailsActions';

const paperSx = (mobile) => ({ borderRadius: mobile ? 0 : 3, maxHeight: '90vh' });

const ProductDetailsDialog = ({ open, onClose, product }) => {
  const isMobile = useMediaQuery(useTheme().breakpoints.down('md'));
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const actions = useProductActions(product);

  if (!product) return null;
  const images = product.images || [product.image];
  const onAddToCart = () => { for (let i = 0; i < quantity; i++) actions.addToCart(); };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth fullScreen={isMobile} PaperProps={{ sx: paperSx(isMobile) }}>
      <ProductDetailsHeader onClose={onClose} />
      <DialogContent sx={{ p: 0 }}>
        <Grid container>
          <Grid item xs={12} md={6}>
            <ProductGallery images={images} selected={selectedImage} onSelect={setSelectedImage} alt={product.name} />
          </Grid>
          <Grid item xs={12} md={6}>
            <ProductDetailsBody product={product} quantity={quantity} onQuantityChange={setQuantity} />
          </Grid>
        </Grid>
      </DialogContent>
      <ProductDetailsActions
        product={product}
        quantity={quantity}
        inCart={actions.inCart}
        isWishlisted={actions.isWishlisted}
        onAddToCart={onAddToCart}
        onWishlistToggle={actions.toggleWishlist}
      />
    </Dialog>
  );
};

export default ProductDetailsDialog;
