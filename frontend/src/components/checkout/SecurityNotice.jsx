import { Alert, Typography } from '@mui/material';
import { Security } from '@mui/icons-material';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';

const SecurityNotice = () => (
  <Alert severity="info" icon={<Security />} sx={{ mb: 3, borderRadius: 2 }}>
    <Typography variant="body2">{CHECKOUT_TEXT.securityNotice}</Typography>
  </Alert>
);

export default SecurityNotice;
