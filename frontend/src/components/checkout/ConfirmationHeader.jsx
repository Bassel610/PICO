import { Box, Typography, Chip } from '@mui/material';
import { CheckCircle } from '@mui/icons-material';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';

const ICON_SX = {
  fontSize: 80, color: 'var(--color-success)', mb: 2,
  animation: 'pulse 2s infinite',
  '@keyframes pulse': {
    '0%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.05)' }, '100%': { transform: 'scale(1)' },
  },
};
const CHIP_SX = {
  backgroundColor: 'var(--color-success)', color: 'white',
  fontWeight: 600, fontSize: '1rem', px: 2, py: 1,
};
const C = CHECKOUT_TEXT.confirmation;

const ConfirmationHeader = ({ orderId }) => (
  <Box sx={{ textAlign: 'center', mb: 4 }}>
    <CheckCircle sx={ICON_SX} />
    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, color: 'var(--color-success)' }}>{C.title}</Typography>
    <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>{C.subtitle}</Typography>
    <Chip label={C.orderId(orderId)} sx={CHIP_SX} />
  </Box>
);

export default ConfirmationHeader;
