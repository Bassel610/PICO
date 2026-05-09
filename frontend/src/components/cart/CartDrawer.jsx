import { Drawer, Box, Stack } from '@mui/material';
import { useMainContext } from '@/store/MainContext';
import { cartTotals } from '@/lib/cart.calc';
import { CART_TEXT } from '@/constants/cart.text';
import CartHeader from './CartHeader';
import EmptyCart from './EmptyCart';
import FreeShippingNotice from './FreeShippingNotice';
import CartItemRow from './CartItemRow';
import CartTotalsTable from '@/atoms/CartTotalsTable';
import CartActions from './CartActions';
import TrustLine from './TrustLine';

const DRAWER_SX = { '& .MuiDrawer-paper': { width: { xs: '100vw', sm: 400 }, maxWidth: '100vw' } };
const FOOTER_SX = { p: 2, borderTop: '1px solid var(--color-border-light)', backgroundColor: 'var(--color-background-light)' };

const CartDrawer = ({ open, onClose, onViewCart, onCheckout }) => {
  const { cart, updateCartQuantity, removeFromCart } = useMainContext();
  const totals = cartTotals(cart);

  const changeQty = (id, q) => (q <= 0 ? removeFromCart(id) : updateCartQuantity(id, q));

  return (
    <Drawer anchor="right" open={open} onClose={onClose} sx={DRAWER_SX}>
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <CartHeader title={CART_TEXT.title} count={totals.count} onClose={onClose} />
        <Box sx={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {totals.count === 0 ? (
            <EmptyCart onContinue={onClose} />
          ) : (
            <>
              <Box sx={{ p: 2 }}>
                <FreeShippingNotice subtotal={totals.subtotal} />
              </Box>
              <Box sx={{ flex: 1, overflow: 'auto', p: 2, pt: 0 }}>
                <Stack spacing={2}>
                  {cart.map((item) => (
                    <CartItemRow key={item.id} item={item} onChangeQty={changeQty} onRemove={removeFromCart} />
                  ))}
                </Stack>
              </Box>
              <Box sx={FOOTER_SX}>
                <Box sx={{ mb: 2 }}>
                  <CartTotalsTable totals={totals} />
                </Box>
                <CartActions onCheckout={onCheckout} onViewCart={onViewCart} />
                <TrustLine />
              </Box>
            </>
          )}
        </Box>
      </Box>
    </Drawer>
  );
};

export default CartDrawer;
