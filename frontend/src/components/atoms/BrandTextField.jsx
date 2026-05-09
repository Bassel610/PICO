import { TextField } from '@mui/material';
import IconAdornment from './IconAdornment';

const ROUNDED_SX = { '& .MuiOutlinedInput-root': { borderRadius: 2 } };

const BrandTextField = ({ icon, endAdornment, ...rest }) => (
  <TextField
    fullWidth
    sx={ROUNDED_SX}
    InputProps={{
      ...(icon && { startAdornment: <IconAdornment icon={icon} /> }),
      ...(endAdornment && { endAdornment }),
    }}
    {...rest}
  />
);

export default BrandTextField;
