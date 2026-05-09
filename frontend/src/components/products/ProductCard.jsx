import { useState } from 'react';
import { Card } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useProductActions } from '@/hooks/useProductActions';
import { isInStock } from '@/lib/product.calc';
import WishlistIconButton from '@/atoms/WishlistIconButton';
import ProductCardSkeleton from './ProductCardSkeleton';
import ProductCardBadges from './ProductCardBadges';
import ProductCardImage from './ProductCardImage';
import ProductCardActions from './ProductCardActions';
import ProductCardInfo from './ProductCardInfo';
import ProductDetailsDialog from './ProductDetailsDialog';

const CARD_SX = {
  position: 'relative', borderRadius: 3, overflow: 'hidden',
  transition: 'all 0.3s ease-in-out', cursor: 'pointer',
  height: '100%', display: 'flex', flexDirection: 'column',
  '&:hover': {
    transform: { xs: 'none', md: 'translateY(-8px)' },
    boxShadow: { xs: '0 4px 20px rgba(0,0,0,0.1)', md: '0 12px 40px rgba(0,0,0,0.15)' },
  },
};
const WISHLIST_SX = { position: 'absolute', top: 12, right: 12, zIndex: 2 };

const ProductCard = ({ product, loading = false }) => {
  const navigate = useNavigate();
  const actions = useProductActions(product);
  const [hovered, setHovered] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  if (loading) return <ProductCardSkeleton />;
  if (!product) return null;

  const stop = (fn) => (e) => { e.stopPropagation(); fn(); };

  return (
    <>
      <Card
        sx={CARD_SX}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => navigate(`/products/${product.id}`)}
      >
        <ProductCardBadges product={product} />
        <WishlistIconButton active={actions.isWishlisted} onClick={stop(actions.toggleWishlist)} sx={WISHLIST_SX} />
        <ProductCardImage src={product.image} alt={product.name} hovered={hovered} />
        <ProductCardActions
          hovered={hovered}
          inCart={actions.inCart}
          disabled={!isInStock(product) || actions.inCart}
          onQuickView={stop(() => setDialogOpen(true))}
          onAddToCart={stop(actions.addToCart)}
        />
        <ProductCardInfo product={product} />
      </Card>
      <ProductDetailsDialog open={dialogOpen} onClose={() => setDialogOpen(false)} product={product} />
    </>
  );
};

export default ProductCard;
