import { Box, CardContent, Typography, Rating } from '@mui/material';
import PriceTag from '@/atoms/PriceTag';
import CategoryChip from '@/atoms/CategoryChip';
import { PRODUCTS_TEXT } from '@/constants/products.text';

const NAME_SX = {
  fontWeight: 600, mb: 1, fontSize: '1rem', lineHeight: 1.3,
  display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
};
const DESC_SX = {
  mb: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.4,
};

const ProductCardInfo = ({ product }) => (
  <CardContent sx={{ flexGrow: 1, p: 2 }}>
    <Typography variant="h6" sx={NAME_SX}>{product.name}</Typography>
    <Typography variant="body2" color="text.secondary" sx={DESC_SX}>{product.description}</Typography>
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
      <Rating value={product.rating} precision={0.1} readOnly size="small" sx={{ mr: 1 }} />
      <Typography variant="body2" color="text.secondary">{PRODUCTS_TEXT.reviews(product.reviewCount ?? product.reviews ?? 0)}</Typography>
    </Box>
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <PriceTag price={product.price} originalPrice={product.originalPrice} />
      <CategoryChip label={product.category} />
    </Box>
  </CardContent>
);

export default ProductCardInfo;
