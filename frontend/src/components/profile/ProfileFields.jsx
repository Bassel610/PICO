import { Grid } from '@mui/material';
import { Person, Email, Phone, LocationOn } from '@mui/icons-material';
import BrandTextField from '@/atoms/BrandTextField';
import { PROFILE_TEXT } from '@/constants/profile.text';

const F = PROFILE_TEXT.fields;

const Field = ({ name, label, icon, span = 6, type, data, disabled, onChange }) => (
  <Grid item xs={12} sm={span}>
    <BrandTextField
      label={label}
      icon={icon}
      type={type}
      value={data[name]}
      onChange={(e) => onChange(name, e.target.value)}
      disabled={disabled}
    />
  </Grid>
);

const ProfileFields = ({ data, disabled, onChange }) => (
  <Grid container spacing={3}>
    <Field name="firstName" label={F.firstName} icon={Person} data={data} disabled={disabled} onChange={onChange} />
    <Field name="lastName" label={F.lastName} data={data} disabled={disabled} onChange={onChange} />
    <Field name="email" label={F.email} icon={Email} type="email" data={data} disabled={disabled} onChange={onChange} />
    <Field name="phone" label={F.phone} icon={Phone} data={data} disabled={disabled} onChange={onChange} />
    <Field name="address" label={F.address} icon={LocationOn} span={12} data={data} disabled={disabled} onChange={onChange} />
    <Field name="city" label={F.city} span={4} data={data} disabled={disabled} onChange={onChange} />
    <Field name="state" label={F.state} span={4} data={data} disabled={disabled} onChange={onChange} />
    <Field name="zipCode" label={F.zipCode} span={4} data={data} disabled={disabled} onChange={onChange} />
  </Grid>
);

export default ProfileFields;
