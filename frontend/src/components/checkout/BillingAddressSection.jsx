import { Box, RadioGroup, FormControlLabel, Radio } from '@mui/material';
import SectionTitle from '@/atoms/SectionTitle';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';
import BillingAddressFields from './BillingAddressFields';

const BillingAddressSection = ({ data, onChange }) => (
  <Box sx={{ mb: 4 }}>
    <SectionTitle sx={{ mb: 2 }}>{CHECKOUT_TEXT.billingTitle}</SectionTitle>
    <RadioGroup value={data.billingAddress} onChange={(e) => onChange('billingAddress', e.target.value)} sx={{ mb: 2 }}>
      <FormControlLabel value="same" control={<Radio />} label={CHECKOUT_TEXT.billingSame} />
      <FormControlLabel value="different" control={<Radio />} label={CHECKOUT_TEXT.billingDifferent} />
    </RadioGroup>
    {data.billingAddress === 'different' && <BillingAddressFields data={data} onChange={onChange} />}
  </Box>
);

export default BillingAddressSection;
