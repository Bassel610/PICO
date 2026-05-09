import { Grid, TextField } from '@mui/material';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';

const F = CHECKOUT_TEXT.fields;
const Field = ({ name, label, span, data, onChange }) => (
  <Grid item xs={12} sm={span}>
    <TextField fullWidth label={label} value={data[name]} onChange={(e) => onChange(name, e.target.value)} required />
  </Grid>
);

const BillingAddressFields = ({ data, onChange }) => (
  <Grid container spacing={2}>
    <Field name="billingFirstName" label={F.firstName} span={6} data={data} onChange={onChange} />
    <Field name="billingLastName" label={F.lastName} span={6} data={data} onChange={onChange} />
    <Field name="billingAddress1" label={F.billingAddress} span={12} data={data} onChange={onChange} />
    <Field name="billingCity" label={F.city} span={4} data={data} onChange={onChange} />
    <Field name="billingState" label={F.state} span={4} data={data} onChange={onChange} />
    <Field name="billingZipCode" label={F.zipCode} span={4} data={data} onChange={onChange} />
  </Grid>
);

export default BillingAddressFields;
