import { DialogActions, Stack, Button } from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import WishlistIconButton from '@/atoms/WishlistIconButton';
import { isInStock } from '@/lib/product.calc';
import { PRODUCTS_TEXT } from '@/constants/products.text';

const ACTIONS_SX = { p: 3, borderTop: '1px solid var(--color-border-light)' };
const CART_BTN_SX = {
  backgroundColor: 'var(--color-primary)', py: 1.5, fontSize: '1rem', textTransform: 'none',
  '&:hover': { backgroundColor: 'var(--color-primary-dark)' },
};

const ProductDetailsActions = ({ product, quantity, inCart, isWishlisted, onAddToCart, onWishlistToggle }) => (
  <DialogActions sx={ACTIONS_SX}>
    <Stack direction="row" spacing={2} sx={{ width: '100%' }}>
      <WishlistIconButton active={isWishlisted} onClick={onWishlistToggle} />
      <Button
        variant="contained"
        startIcon={<ShoppingCart />}
        onClick={onAddToCart}
        disabled={!isInStock(product) || inCart}
        fullWidth
        sx={CART_BTN_SX}
      >
        {inCart ? PRODUCTS_TEXT.alreadyInCart : PRODUCTS_TEXT.addNToCart(quantity)}
      </Button>
    </Stack>
  </DialogActions>
);

export default ProductDetailsActions;
