import { Slide } from '@mui/material';
import { forwardRef } from 'react';

const AuthSlideTransition = forwardRef((props, ref) => (
  <Slide direction="up" ref={ref} {...props} />
));

export default AuthSlideTransition;
