import { FormControlLabel, Typography } from '@mui/material';
import BrandCheckbox from '@/atoms/BrandCheckbox';
import BrandLink from '@/atoms/BrandLink';
import { AUTH_TEXT } from '@/constants/auth.text';

const T = AUTH_TEXT.register;
const LINK_SX = { color: 'var(--color-primary)', fontWeight: 400 };

const TermsCheckbox = ({ checked, onChange, disabled, error }) => (
  <>
    <FormControlLabel
      control={<BrandCheckbox checked={checked} onChange={(e) => onChange(e.target.checked)} disabled={disabled} />}
      label={
        <Typography variant="body2">
          {T.agreePrefix}
          <BrandLink href="#" sx={LINK_SX}>{T.terms}</BrandLink>
          {T.and}
          <BrandLink href="#" sx={LINK_SX}>{T.privacy}</BrandLink>
        </Typography>
      }
    />
    {error && (
      <Typography variant="caption" color="error">{error}</Typography>
    )}
  </>
);

export default TermsCheckbox;
