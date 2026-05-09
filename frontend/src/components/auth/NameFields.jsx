import { Grid } from '@mui/material';
import { Person } from '@mui/icons-material';
import BrandTextField from '@/atoms/BrandTextField';
import { AUTH_TEXT } from '@/constants/auth.text';

const NameFields = ({ data, errors, onChange, disabled }) => (
  <Grid container spacing={2}>
    <Grid item xs={12} sm={6}>
      <BrandTextField
        label={AUTH_TEXT.fields.firstName}
        icon={Person}
        value={data.firstName}
        onChange={(e) => onChange('firstName', e.target.value)}
        error={!!errors.firstName}
        helperText={errors.firstName}
        disabled={disabled}
      />
    </Grid>
    <Grid item xs={12} sm={6}>
      <BrandTextField
        label={AUTH_TEXT.fields.lastName}
        value={data.lastName}
        onChange={(e) => onChange('lastName', e.target.value)}
        error={!!errors.lastName}
        helperText={errors.lastName}
        disabled={disabled}
      />
    </Grid>
  </Grid>
);

export default NameFields;
