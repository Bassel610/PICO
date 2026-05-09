import { Checkbox } from '@mui/material';

const BRAND_CHECKBOX_SX = {
  color: 'var(--color-primary)',
  '&.Mui-checked': { color: 'var(--color-primary)' },
};

const BrandCheckbox = (props) => <Checkbox sx={BRAND_CHECKBOX_SX} {...props} />;

export default BrandCheckbox;
