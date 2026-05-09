import { Box, FormControlLabel, Checkbox, TextField } from '@mui/material';
import SectionTitle from '@/atoms/SectionTitle';
import { useShippingForm } from '@/hooks/useShippingForm';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';
import ContactSection from './ContactSection';
import AddressSection from './AddressSection';
import ShippingMethodList from './ShippingMethodList';
import DeliveryEstimate from './DeliveryEstimate';

const ShippingForm = ({ data, onChange, user }) => {
  const form = useShippingForm({ data, user, onChange });
  return (
    <Box>
      <SectionTitle sx={{ mb: 3, fontSize: '1.5rem' }}>{CHECKOUT_TEXT.shippingTitle}</SectionTitle>
      <ContactSection data={form.data} errors={form.errors} onChange={form.setField} />
      <AddressSection data={form.data} errors={form.errors} onChange={form.setField} />
      <ShippingMethodList value={form.data.shippingMethod} onChange={(v) => form.setField('shippingMethod', v)} />
      <Box sx={{ mb: 4 }}>
        <TextField
          fullWidth
          label={CHECKOUT_TEXT.specialInstructions}
          multiline rows={3}
          value={form.data.specialInstructions}
          onChange={(e) => form.setField('specialInstructions', e.target.value)}
          placeholder={CHECKOUT_TEXT.specialPlaceholder}
        />
      </Box>
      {user && (
        <FormControlLabel
          control={<Checkbox checked={form.data.saveAddress} onChange={(e) => form.setField('saveAddress', e.target.checked)} />}
          label={CHECKOUT_TEXT.saveAddress}
          sx={{ mb: 2 }}
        />
      )}
      <DeliveryEstimate method={form.data.shippingMethod} />
    </Box>
  );
};

export default ShippingForm;
