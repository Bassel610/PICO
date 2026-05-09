import { Box, Stack } from '@mui/material';
import { useMainContext } from '@/store/MainContext';
import SectionTitle from '@/atoms/SectionTitle';
import { CART_TEXT } from '@/constants/cart.text';
import EmptyCart from './EmptyCart';
import FreeShippingNotice from './FreeShippingNotice';
import CartItemRow from './CartItemRow';
import SavingsAlert from './SavingsAlert';
import { cartSubtotal } from '@/lib/cart.calc';

const Summary = ({ cart, editable = true }) => {
  const { updateCartQuantity, removeFromCart } = useMainContext();
  const changeQty = (id, q) => (q <= 0 ? removeFromCart(id) : updateCartQuantity(id, q));

  if (!cart || cart.length === 0) return <EmptyCart />;
  const subtotal = cartSubtotal(cart);

  return (
    <Box>
      <SectionTitle sx={{ mb: 3, fontSize: '1.25rem' }}>{CART_TEXT.reviewOrder}</SectionTitle>
      <FreeShippingNotice subtotal={subtotal} sx={{ mb: 3 }} />
      <Stack spacing={2}>
        {cart.map((item) => (
          <CartItemRow key={item.id} item={item} onChangeQty={changeQty} onRemove={removeFromCart} editable={editable} />
        ))}
      </Stack>
      <SavingsAlert cart={cart} />
    </Box>
  );
};

export default Summary;
