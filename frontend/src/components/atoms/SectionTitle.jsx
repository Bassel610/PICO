import { Typography } from '@mui/material';

const SectionTitle = ({ children, sx, ...rest }) => (
  <Typography variant="h6" sx={{ fontWeight: 600, ...sx }} {...rest}>
    {children}
  </Typography>
);

export default SectionTitle;
