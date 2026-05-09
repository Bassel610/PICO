import { InputAdornment } from '@mui/material';

const IconAdornment = ({ position = 'start', icon: Icon, color = 'action' }) => (
  <InputAdornment position={position}>
    <Icon color={color} />
  </InputAdornment>
);

export default IconAdornment;
