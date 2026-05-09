import { Box, Stack, Typography, Chip, Rating, Divider } from '@mui/material';
import SectionTitle from '@/atoms/SectionTitle';
import QuantityStepper from '@/atoms/QuantityStepper';
import ProductPriceRow from './ProductPriceRow';
import ProductSpecs from './ProductSpecs';
import { PRODUCTS_TEXT } from '@/constants/products.text';

const ProductDetailsBody = ({ product, quantity, onQuantityChange }) => (
  <Box sx={{ p: 3 }}>
    <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>{product.name}</Typography>
    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
      <Rating value={product.rating} readOnly precision={0.1} />
      <Typography variant="body2" color="text.secondary">{PRODUCTS_TEXT.reviews(product.rating)}</Typography>
    </Stack>
    <ProductPriceRow price={product.price} originalPrice={product.originalPrice} />
    <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
      <Chip label={product.category} color="primary" variant="outlined" />
      {(product.organic || product.isOrganic) && (
        <Chip label={PRODUCTS_TEXT.organic} color="success" variant="outlined" />
      )}
      {product.brand && <Chip label={product.brand} variant="outlined" />}
    </Stack>
    <Divider sx={{ my: 2 }} />
    <SectionTitle sx={{ mb: 1 }}>{PRODUCTS_TEXT.description}</SectionTitle>
    <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.6 }}>{product.description}</Typography>
    <ProductSpecs product={product} />
    <Divider sx={{ my: 2 }} />
    <Box sx={{ mb: 3 }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>{PRODUCTS_TEXT.quantityLabel}</Typography>
      <QuantityStepper value={quantity} onChange={onQuantityChange} max={10} size={32} />
    </Box>
  </Box>
);

export default ProductDetailsBody;
