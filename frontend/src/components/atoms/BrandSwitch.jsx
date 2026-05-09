import { Switch } from '@mui/material';

const SX = {
  '& .MuiSwitch-switchBase.Mui-checked': { color: 'var(--color-primary)' },
  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: 'var(--color-primary)' },
};

const BrandSwitch = (props) => <Switch sx={SX} {...props} />;

export default BrandSwitch;
