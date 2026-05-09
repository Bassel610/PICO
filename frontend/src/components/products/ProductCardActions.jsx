import { Box, Stack, IconButton, Button } from '@mui/material';
import { Visibility, ShoppingCart } from '@mui/icons-material';
import { PRODUCTS_TEXT } from '@/constants/products.text';

const WRAP_SX = (hovered) => ({
  position: 'absolute', bottom: 0, left: 0, right: 0,
  background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
  padding: { xs: 1.5, md: 2 },
  transform: { xs: 'translateY(0)', md: hovered ? 'translateY(0)' : 'translateY(100%)' },
  transition: 'transform 0.3s ease',
});
const ICON_BTN_SX = {
  backgroundColor: 'rgba(255, 255, 255, 0.9)',
  color: 'var(--color-primary)',
  minWidth: { xs: '44px', md: 'auto' },
  '&:hover': { backgroundColor: 'white' },
};
const CART_BTN_SX = {
  backgroundColor: 'var(--color-primary)', color: 'white',
  fontSize: { xs: '0.8rem', md: '0.875rem' },
  width: { xs: '100%', sm: 'auto' },
  '&:hover': { backgroundColor: 'var(--color-primary-dark)' },
  '&:disabled': { backgroundColor: 'var(--color-neutral-400)' },
};

const ProductCardActions = ({ hovered, inCart, disabled, onQuickView, onAddToCart }) => (
  <Box sx={WRAP_SX(hovered)}>
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} justifyContent="center" alignItems="center">
      <IconButton onClick={onQuickView} aria-label="Quick view" sx={ICON_BTN_SX}>
        <Visibility />
      </IconButton>
      <Button variant="contained" startIcon={<ShoppingCart />} onClick={onAddToCart} disabled={disabled} sx={CART_BTN_SX}>
        {inCart ? PRODUCTS_TEXT.inCart : PRODUCTS_TEXT.addToCart}
      </Button>
    </Stack>
  </Box>
);

export default ProductCardActions;
