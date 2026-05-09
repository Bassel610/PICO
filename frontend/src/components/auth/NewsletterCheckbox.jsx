import { FormControlLabel, Typography } from '@mui/material';
import BrandCheckbox from '@/atoms/BrandCheckbox';
import { AUTH_TEXT } from '@/constants/auth.text';

const NewsletterCheckbox = ({ checked, onChange, disabled }) => (
  <FormControlLabel
    control={<BrandCheckbox checked={checked} onChange={(e) => onChange(e.target.checked)} disabled={disabled} />}
    label={<Typography variant="body2">{AUTH_TEXT.register.newsletter}</Typography>}
  />
);

export default NewsletterCheckbox;
