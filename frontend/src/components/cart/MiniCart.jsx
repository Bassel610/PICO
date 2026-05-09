import { Popover, Box, Stack, Chip } from '@mui/material';
import { useMainContext } from '@/store/MainContext';
import { cartTotals } from '@/lib/cart.calc';
import { CART_TEXT, CART_LIMITS } from '@/constants/cart.text';
import CartHeader from './CartHeader';
import EmptyCart from './EmptyCart';
import FreeShippingNotice from './FreeShippingNotice';
import CartItemRow from './CartItemRow';
import CartTotalsTable from '@/atoms/CartTotalsTable';
import CartActions from './CartActions';

const POPOVER_SX = {
  '& .MuiPopover-paper': {
    width: 380, maxWidth: '90vw', maxHeight: '80vh', borderRadius: 2,
    boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
    border: '1px solid var(--color-border-light)',
  },
};
const FOOTER_SX = { p: 2, borderTop: '1px solid var(--color-border-light)', backgroundColor: 'var(--color-background-light)' };

const MiniCart = ({ anchorEl, open, onClose, onViewCart, onCheckout }) => {
  const { cart, updateCartQuantity, removeFromCart } = useMainContext();
  const totals = cartTotals(cart);
  const changeQty = (id, q) => (q <= 0 ? removeFromCart(id) : updateCartQuantity(id, q));
  const preview = cart.slice(0, CART_LIMITS.miniPreviewCount);
  const overflow = cart.length - CART_LIMITS.miniPreviewCount;

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      sx={POPOVER_SX}
    >
      <Box sx={{ maxHeight: '80vh', display: 'flex', flexDirection: 'column' }}>
        <CartHeader title={`${CART_TEXT.miniTitle} (${totals.count})`} count={totals.count} onClose={onClose} showBadge={false} />
        {totals.count === 0 ? (
          <EmptyCart onContinue={onClose} />
        ) : (
          <>
            <Box sx={{ p: 2, pb: 0 }}>
              <FreeShippingNotice subtotal={totals.subtotal} />
            </Box>
            <Box sx={{ flex: 1, overflow: 'auto', maxHeight: 300 }}>
              <Stack spacing={1} sx={{ p: 2 }}>
                {preview.map((item) => (
                  <CartItemRow key={item.id} item={item} onChangeQty={changeQty} onRemove={removeFromCart} compact showTotal={false} />
                ))}
                {overflow > 0 && (
                  <Box sx={{ textAlign: 'center', py: 1 }}>
                    <Chip label={CART_TEXT.moreItems(overflow)} size="small" variant="outlined" onClick={onViewCart} sx={{ cursor: 'pointer' }} />
                  </Box>
                )}
              </Stack>
            </Box>
            <Box sx={FOOTER_SX}>
              <Box sx={{ mb: 2 }}>
                <CartTotalsTable totals={totals} showTax={false} showCount={false} />
              </Box>
              <CartActions onCheckout={onCheckout} onViewCart={onViewCart} small />
            </Box>
          </>
        )}
      </Box>
    </Popover>
  );
};

export default MiniCart;
