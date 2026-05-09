import { Email, Phone } from '@mui/icons-material';
import BrandTextField from '@/atoms/BrandTextField';
import { AUTH_TEXT } from '@/constants/auth.text';
import NameFields from './NameFields';
import PasswordPair from './PasswordPair';

const RegisterFields = ({ data, errors, onChange, disabled }) => (
  <>
    <NameFields data={data} errors={errors} onChange={onChange} disabled={disabled} />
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
    <BrandTextField
      label={AUTH_TEXT.fields.phone}
      type="tel"
      icon={Phone}
      value={data.phone}
      onChange={(e) => onChange('phone', e.target.value)}
      disabled={disabled}
    />
    <PasswordPair data={data} errors={errors} onChange={onChange} disabled={disabled} />
  </>
);

export default RegisterFields;
