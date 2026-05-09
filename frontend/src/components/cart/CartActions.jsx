import { Stack, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { CART_TEXT } from '@/constants/cart.text';

const PRIMARY_SX = (small) => ({
  backgroundColor: 'var(--color-primary)',
  color: 'white',
  py: small ? 1 : 1.5,
  fontWeight: 600,
  textTransform: 'none',
  '&:hover': { backgroundColor: 'var(--color-primary-dark)' },
});
const OUTLINED_SX = (small) => ({
  borderColor: 'var(--color-primary)',
  color: 'var(--color-primary)',
  py: small ? 1 : 1.5,
  fontWeight: 600,
  textTransform: 'none',
  '&:hover': { backgroundColor: 'var(--color-secondary-light)' },
});

const CartActions = ({ onCheckout, onViewCart, small = false }) => (
  <Stack spacing={small ? 1 : 2}>
    <Button variant="contained" fullWidth onClick={onCheckout} endIcon={<ArrowForward />} sx={PRIMARY_SX(small)}>
      {CART_TEXT.checkout}
    </Button>
    {onViewCart && (
      <Button variant="outlined" fullWidth onClick={onViewCart} sx={OUTLINED_SX(small)}>
        {CART_TEXT.viewCart}
      </Button>
    )}
  </Stack>
);

export default CartActions;
