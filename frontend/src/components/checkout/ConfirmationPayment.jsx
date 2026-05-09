import { Card, CardContent, Stack, Box, Typography } from '@mui/material';
import SectionTitle from '@/atoms/SectionTitle';
import { PAYMENT_METHODS } from '@/constants/checkout.options';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';

const C = CHECKOUT_TEXT.confirmation;

const describeMethod = (payment) => {
  if (payment.paymentMethod === 'card') return `Card ending in ****${payment.cardNumber?.slice(-4)}`;
  return PAYMENT_METHODS.find((m) => m.id === payment.paymentMethod)?.name || '';
};

const describeBilling = (payment) =>
  payment.billingAddress === 'same'
    ? CHECKOUT_TEXT.billingSame
    : `${payment.billingFirstName} ${payment.billingLastName}, ${payment.billingAddress1}, ${payment.billingCity}, ${payment.billingState} ${payment.billingZipCode}`;

const ConfirmationPayment = ({ payment }) => (
  <Card sx={{ borderRadius: 2 }}>
    <CardContent>
      <SectionTitle sx={{ mb: 2 }}>{C.paymentInfo}</SectionTitle>
      <Stack spacing={2}>
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>{C.paymentMethod}</Typography>
          <Typography variant="body2" color="text.secondary">{describeMethod(payment)}</Typography>
        </Box>
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>{C.billingAddress}</Typography>
          <Typography variant="body2" color="text.secondary">{describeBilling(payment)}</Typography>
        </Box>
      </Stack>
    </CardContent>
  </Card>
);

export default ConfirmationPayment;
