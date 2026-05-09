import { Card, CardContent } from '@mui/material';
import SectionTitle from '@/atoms/SectionTitle';
import CartTotalsTable from '@/atoms/CartTotalsTable';
import { cartTotals } from '@/lib/cart.calc';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';

const PaymentTotalCard = ({ subtotal }) => {
  const totals = cartTotals([{ price: subtotal, quantity: 1 }]);
  totals.subtotal = subtotal;
  return (
    <Card sx={{ backgroundColor: 'var(--color-background-light)', borderRadius: 2 }}>
      <CardContent>
        <SectionTitle sx={{ mb: 2 }}>{CHECKOUT_TEXT.totalTitle}</SectionTitle>
        <CartTotalsTable totals={totals} showCount={false} />
      </CardContent>
    </Card>
  );
};

export default PaymentTotalCard;
