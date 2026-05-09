import { Box, Typography } from '@mui/material';

const PRIMARY = { fontWeight: 700, color: 'var(--color-primary)' };
const STRIKE = { textDecoration: 'line-through', color: 'var(--color-text-secondary)', ml: 1 };

const PriceTag = ({ price, originalPrice, size = '1.1rem' }) => (
  <Box sx={{ display: 'flex', alignItems: 'baseline' }}>
    <Typography sx={{ ...PRIMARY, fontSize: size }}>${price}</Typography>
    {originalPrice && originalPrice > price && (
      <Typography variant="caption" sx={STRIKE}>${originalPrice}</Typography>
    )}
  </Box>
);

export default PriceTag;
