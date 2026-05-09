import { Box, FormControlLabel, Checkbox } from '@mui/material';
import SectionTitle from '@/atoms/SectionTitle';
import { usePaymentForm } from '@/hooks/usePaymentForm';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';
import SecurityNotice from './SecurityNotice';
import PaymentMethodList from './PaymentMethodList';
import CardFields from './CardFields';
import PaymentMethodNote from './PaymentMethodNote';
import BillingAddressSection from './BillingAddressSection';
import PaymentTotalCard from './PaymentTotalCard';

const PaymentForm = ({ data, onChange, total }) => {
  const form = usePaymentForm({ data, onChange });
  const isCard = form.data.paymentMethod === 'card';
  return (
    <Box>
      <SectionTitle sx={{ mb: 3, fontSize: '1.5rem' }}>{CHECKOUT_TEXT.paymentTitle}</SectionTitle>
      <SecurityNotice />
      <PaymentMethodList value={form.data.paymentMethod} onChange={(v) => form.setField('paymentMethod', v)} />
      {isCard && <CardFields data={form.data} errors={form.errors} onChange={form.setField} />}
      <PaymentMethodNote method={form.data.paymentMethod} />
      {isCard && <BillingAddressSection data={form.data} onChange={form.setField} />}
      <FormControlLabel
        control={<Checkbox checked={form.data.savePaymentMethod} onChange={(e) => form.setField('savePaymentMethod', e.target.checked)} />}
        label={CHECKOUT_TEXT.savePayment}
        sx={{ mb: 3 }}
      />
      <PaymentTotalCard subtotal={total} />
    </Box>
  );
};

export default PaymentForm;
