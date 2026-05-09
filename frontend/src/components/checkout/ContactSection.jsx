import { Box, Grid, TextField } from '@mui/material';
import SectionTitle from '@/atoms/SectionTitle';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';

const F = CHECKOUT_TEXT.fields;
const Field = ({ name, label, type, data, errors, onChange, span = 6 }) => (
  <Grid item xs={12} sm={span}>
    <TextField
      fullWidth
      label={label}
      type={type}
      value={data[name] || ''}
      onChange={(e) => onChange(name, e.target.value)}
      error={!!errors[name]}
      helperText={errors[name]}
      required
    />
  </Grid>
);

const ContactSection = ({ data, errors, onChange }) => (
  <Box sx={{ mb: 4 }}>
    <SectionTitle sx={{ mb: 2 }}>{CHECKOUT_TEXT.contactTitle}</SectionTitle>
    <Grid container spacing={2}>
      <Field name="firstName" label={F.firstName} data={data} errors={errors} onChange={onChange} />
      <Field name="lastName" label={F.lastName} data={data} errors={errors} onChange={onChange} />
      <Field name="email" label={F.email} type="email" data={data} errors={errors} onChange={onChange} />
      <Field name="phone" label={F.phone} data={data} errors={errors} onChange={onChange} />
    </Grid>
  </Box>
);

export default ContactSection;
