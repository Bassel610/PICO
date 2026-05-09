import { Grid } from '@mui/material';
import PasswordField from '@/atoms/PasswordField';
import { AUTH_TEXT } from '@/constants/auth.text';

const PasswordPair = ({ data, errors, onChange, disabled }) => (
  <Grid container spacing={2}>
    <Grid item xs={12} sm={6}>
      <PasswordField
        label={AUTH_TEXT.fields.password}
        value={data.password}
        onChange={(e) => onChange('password', e.target.value)}
        error={!!errors.password}
        helperText={errors.password}
        disabled={disabled}
      />
    </Grid>
    <Grid item xs={12} sm={6}>
      <PasswordField
        withIcon={false}
        label={AUTH_TEXT.fields.confirmPassword}
        value={data.confirmPassword}
        onChange={(e) => onChange('confirmPassword', e.target.value)}
        error={!!errors.confirmPassword}
        helperText={errors.confirmPassword}
        disabled={disabled}
      />
    </Grid>
  </Grid>
);

export default PasswordPair;
