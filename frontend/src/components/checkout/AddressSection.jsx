import { Box, Grid, TextField } from '@mui/material';
import SectionTitle from '@/atoms/SectionTitle';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';
import { COUNTRIES, US_STATES } from '@/constants/checkout.options';
import AddressTypeRadio from './AddressTypeRadio';
import SelectField from './SelectField';

const F = CHECKOUT_TEXT.fields;

const AddressSection = ({ data, errors, onChange }) => (
  <Box sx={{ mb: 4 }}>
    <SectionTitle sx={{ mb: 2 }}>{CHECKOUT_TEXT.addressTitle}</SectionTitle>
    <AddressTypeRadio value={data.addressType} onChange={(v) => onChange('addressType', v)} />
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <TextField fullWidth label={F.address} value={data.address} onChange={(e) => onChange('address', e.target.value)} error={!!errors.address} helperText={errors.address} required />
      </Grid>
      <Grid item xs={12}>
        <TextField fullWidth label={F.apartment} value={data.apartment} onChange={(e) => onChange('apartment', e.target.value)} />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField fullWidth label={F.city} value={data.city} onChange={(e) => onChange('city', e.target.value)} error={!!errors.city} helperText={errors.city} required />
      </Grid>
      <Grid item xs={12} sm={3}>
        <SelectField label={F.state} value={data.state} options={US_STATES} onChange={(v) => onChange('state', v)} required error={!!errors.state} />
      </Grid>
      <Grid item xs={12} sm={3}>
        <TextField fullWidth label={F.zipCode} value={data.zipCode} onChange={(e) => onChange('zipCode', e.target.value)} error={!!errors.zipCode} helperText={errors.zipCode} required />
      </Grid>
      <Grid item xs={12}>
        <SelectField label={F.country} value={data.country} options={COUNTRIES} onChange={(v) => onChange('country', v)} />
      </Grid>
    </Grid>
  </Box>
);

export default AddressSection;
