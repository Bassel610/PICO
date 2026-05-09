import { Box, Grid, Alert, Typography, Button } from '@mui/material';
import { Email, Home } from '@mui/icons-material';
import { cartTotals } from '@/lib/cart.calc';
import { shareOrder, printPage, formatDeliveryDate } from '@/lib/order-receipt';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';
import ConfirmationHeader from './ConfirmationHeader';
import ConfirmationItems from './ConfirmationItems';
import ConfirmationShipping from './ConfirmationShipping';
import ConfirmationPayment from './ConfirmationPayment';
import ConfirmationSummary from './ConfirmationSummary';

const C = CHECKOUT_TEXT.confirmation;
const CONTINUE_SX = {
  backgroundColor: 'var(--color-primary)', px: 4, py: 1.5, fontSize: '1rem', textTransform: 'none',
};

const OrderConfirmation = ({ orderData, cart, total }) => {
  const { orderId, shipping, payment } = orderData;
  const totals = cartTotals(cart);
  if (Math.abs(totals.subtotal - total) > 0.01) totals.subtotal = total;
  totals.total = totals.subtotal + totals.shipping + totals.tax;
  const delivery = new Date(Date.now() + 7 * 86400000);
  const deliveryFull = formatDeliveryDate(delivery);
  const deliveryShort = delivery.toLocaleDateString();

  return (
    <Box>
      <ConfirmationHeader orderId={orderId} />
      <Alert severity="success" icon={<Email />} sx={{ mb: 4, borderRadius: 2 }}>
        <Typography variant="body2">{C.emailNotice(shipping.email)}</Typography>
      </Alert>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <ConfirmationItems cart={cart} />
          <ConfirmationShipping shipping={shipping} deliveryDate={deliveryFull} />
          <ConfirmationPayment payment={payment} />
        </Grid>
        <Grid item xs={12} md={4}>
          <ConfirmationSummary
            totals={totals}
            deliveryDate={deliveryShort}
            onDownload={() => {}}
            onPrint={printPage}
            onShare={() => shareOrder(orderId)}
          />
        </Grid>
      </Grid>
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Button variant="contained" size="large" startIcon={<Home />} sx={CONTINUE_SX}>
          {C.continueShopping}
        </Button>
      </Box>
    </Box>
  );
};

export default OrderConfirmation;
