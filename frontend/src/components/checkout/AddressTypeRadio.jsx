import { RadioGroup, FormControlLabel, Radio, Stack } from '@mui/material';
import { Home, Business } from '@mui/icons-material';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';

const labelFor = (Icon, text) => (
  <Stack direction="row" alignItems="center" spacing={1}>
    <Icon fontSize="small" />
    <span>{text}</span>
  </Stack>
);

const AddressTypeRadio = ({ value, onChange }) => (
  <RadioGroup row value={value} onChange={(e) => onChange(e.target.value)} sx={{ mb: 2 }}>
    <FormControlLabel value="home" control={<Radio />} label={labelFor(Home, CHECKOUT_TEXT.addressType.home)} />
    <FormControlLabel value="business" control={<Radio />} label={labelFor(Business, CHECKOUT_TEXT.addressType.business)} />
  </RadioGroup>
);

export default AddressTypeRadio;
