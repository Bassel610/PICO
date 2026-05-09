import { ShoppingCart } from '@mui/icons-material';
import EmptyState from '@/atoms/EmptyState';
import { CART_TEXT } from '@/constants/cart.text';

const EmptyCart = ({ onContinue }) => (
  <EmptyState
    icon={ShoppingCart}
    title={CART_TEXT.emptyTitle}
    body={CART_TEXT.emptyBody}
    ctaLabel={onContinue ? CART_TEXT.continueShopping : undefined}
    onCta={onContinue}
  />
);

export default EmptyCart;
