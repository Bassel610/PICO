import { Chip } from '@mui/material';
import { discountPercent, isInStock } from '@/lib/product.calc';
import { PRODUCTS_TEXT } from '@/constants/products.text';

const DISCOUNT_SX = {
  position: 'absolute', top: 12, left: 12, zIndex: 2,
  backgroundColor: 'var(--color-error)', color: 'white', fontWeight: 600, fontSize: '0.75rem',
};
const STOCK_SX = {
  position: 'absolute', top: 12, right: 12, zIndex: 2,
  backgroundColor: 'var(--color-neutral-600)', color: 'white', fontWeight: 600, fontSize: '0.75rem',
};

const ProductCardBadges = ({ product }) => {
  const discount = discountPercent(product.price, product.originalPrice);
  return (
    <>
      {discount > 0 && <Chip label={PRODUCTS_TEXT.discountBadge(discount)} sx={DISCOUNT_SX} />}
      {!isInStock(product) && <Chip label={PRODUCTS_TEXT.outOfStock} sx={STOCK_SX} />}
    </>
  );
};

export default ProductCardBadges;
