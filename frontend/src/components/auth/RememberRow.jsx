import { FormControlLabel, Stack } from '@mui/material';
import BrandCheckbox from '@/atoms/BrandCheckbox';
import BrandLink from '@/atoms/BrandLink';
import { AUTH_TEXT } from '@/constants/auth.text';

const RememberRow = ({ checked, onChange, onForgot, disabled }) => (
  <Stack direction="row" justifyContent="space-between" alignItems="center">
    <FormControlLabel
      control={<BrandCheckbox checked={checked} onChange={(e) => onChange(e.target.checked)} disabled={disabled} />}
      label={AUTH_TEXT.login.rememberMe}
    />
    <BrandLink component="button" type="button" variant="body2" onClick={onForgot} disabled={disabled} sx={{ fontWeight: 400 }}>
      {AUTH_TEXT.login.forgotPassword}
    </BrandLink>
  </Stack>
);

export default RememberRow;
