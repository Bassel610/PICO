import { Alert, Typography } from '@mui/material';
import { CART_TEXT, CART_LIMITS } from '@/constants/cart.text';

const FreeShippingNotice = ({ subtotal, sx }) => {
  if (subtotal >= CART_LIMITS.freeShippingThreshold) return null;
  const needed = CART_LIMITS.freeShippingThreshold - subtotal;
  return (
    <Alert severity="info" sx={{ borderRadius: 2, ...sx }}>
      <Typography variant="body2">{CART_TEXT.freeShippingNeeded(needed)}</Typography>
    </Alert>
  );
};

export default FreeShippingNotice;
