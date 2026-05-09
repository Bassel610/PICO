import { Stack, Typography, Chip } from '@mui/material';
import { discountPercent } from '@/lib/product.calc';
import { PRODUCTS_TEXT } from '@/constants/products.text';

const ProductPriceRow = ({ price, originalPrice }) => {
  const pct = discountPercent(price, originalPrice);
  return (
    <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, color: 'var(--color-primary)' }}>
        ${price}
      </Typography>
      {pct > 0 && (
        <>
          <Typography variant="h6" sx={{ textDecoration: 'line-through', color: 'text.secondary' }}>
            ${originalPrice}
          </Typography>
          <Chip label={PRODUCTS_TEXT.offBadge(pct)} color="error" size="small" />
        </>
      )}
    </Stack>
  );
};

export default ProductPriceRow;
