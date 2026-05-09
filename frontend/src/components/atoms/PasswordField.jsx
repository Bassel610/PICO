import { useState } from 'react';
import { IconButton, InputAdornment } from '@mui/material';
import { Lock, Visibility, VisibilityOff } from '@mui/icons-material';
import BrandTextField from './BrandTextField';

const PasswordField = ({ withIcon = true, ...rest }) => {
  const [show, setShow] = useState(false);
  return (
    <BrandTextField
      type={show ? 'text' : 'password'}
      icon={withIcon ? Lock : undefined}
      endAdornment={
        <InputAdornment position="end">
          <IconButton onClick={() => setShow((v) => !v)} edge="end" disabled={rest.disabled}>
            {show ? <VisibilityOff /> : <Visibility />}
          </IconButton>
        </InputAdornment>
      }
      {...rest}
    />
  );
};

export default PasswordField;
