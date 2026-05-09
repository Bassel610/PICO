import { Box, Typography } from '@mui/material';

const FormHeader = ({ title, subtitle }) => (
  <Box sx={{ textAlign: 'center', mb: 4 }}>
    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
      {title}
    </Typography>
    <Typography variant="body1" color="text.secondary">
      {subtitle}
    </Typography>
  </Box>
);

export default FormHeader;
