import { Stack, Typography } from '@mui/material';
import { PRODUCTS_TEXT } from '@/constants/products.text';

const Row = ({ label, value, valueColor }) => (
  <Stack direction="row" justifyContent="space-between">
    <Typography variant="body2" color="text.secondary">{label}</Typography>
    <Typography variant="body2" color={valueColor}>{value}</Typography>
  </Stack>
);

const ProductSpecs = ({ product }) => {
  const stock = product.stock ?? product.stockQuantity ?? 0;
  return (
    <Stack spacing={1} sx={{ mb: 3 }}>
      {product.weight && <Row label={PRODUCTS_TEXT.weight} value={product.weight} />}
      {product.origin && <Row label={PRODUCTS_TEXT.origin} value={product.origin} />}
      <Row
        label={PRODUCTS_TEXT.stock}
        value={stock > 0 ? PRODUCTS_TEXT.available(stock) : PRODUCTS_TEXT.outOfStock}
        valueColor={stock > 0 ? 'success.main' : 'error.main'}
      />
    </Stack>
  );
};

export default ProductSpecs;
