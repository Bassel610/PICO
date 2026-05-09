import { Stack, Button, Box } from '@mui/material';
import { PAGES_TEXT } from '@/constants/pages.text';

const CONTINUE_SX = {
  borderColor: 'var(--color-neutral-400)', color: 'var(--color-text-secondary)',
  textTransform: 'none', flex: 1,
  '&:hover': { borderColor: 'var(--color-primary)', color: 'var(--color-primary)' },
};

const CartPageActions = ({ onContinue, onClear }) => (
  <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid var(--color-border-light)' }}>
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
      <Button variant="outlined" size="large" onClick={onContinue} sx={CONTINUE_SX}>
        {PAGES_TEXT.cart.continueShopping}
      </Button>
      <Button variant="outlined" size="large" color="error" onClick={onClear} sx={{ textTransform: 'none', flex: 1 }}>
        {PAGES_TEXT.cart.clearCart}
      </Button>
    </Stack>
  </Box>
);

export default CartPageActions;
