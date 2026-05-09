import { Stack, Typography } from '@mui/material';
import { LocalShipping } from '@mui/icons-material';
import { CART_TEXT } from '@/constants/cart.text';

const TrustLine = () => (
  <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 2, justifyContent: 'center' }}>
    <LocalShipping sx={{ fontSize: 16, color: 'var(--color-success)' }} />
    <Typography variant="caption" color="text.secondary">{CART_TEXT.trustLine}</Typography>
  </Stack>
);

export default TrustLine;
