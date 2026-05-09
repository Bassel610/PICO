import { Email } from '@mui/icons-material';
import BrandTextField from '@/atoms/BrandTextField';
import PasswordField from '@/atoms/PasswordField';
import { AUTH_TEXT } from '@/constants/auth.text';

const LoginFields = ({ data, errors, onChange, disabled }) => (
  <>
    <BrandTextField
      label={AUTH_TEXT.fields.email}
      type="email"
      icon={Email}
      value={data.email}
      onChange={(e) => onChange('email', e.target.value)}
      error={!!errors.email}
      helperText={errors.email}
      disabled={disabled}
    />
    <PasswordField
      label={AUTH_TEXT.fields.password}
      value={data.password}
      onChange={(e) => onChange('password', e.target.value)}
      error={!!errors.password}
      helperText={errors.password}
      disabled={disabled}
    />
  </>
);

export default LoginFields;
