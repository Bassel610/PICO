import { Box, Stack, Typography } from '@mui/material';
import { LocalShipping } from '@mui/icons-material';
import { PAGES_TEXT } from '@/constants/pages.text';

const SX = { p: 2, backgroundColor: 'var(--color-background-light)', borderRadius: 2 };

const ShippingInfoBox = () => (
  <Box sx={SX}>
    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
      <LocalShipping color="primary" />
      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{PAGES_TEXT.cart.shippingTitle}</Typography>
    </Stack>
    {PAGES_TEXT.cart.shippingLines.map((line) => (
      <Typography key={line} variant="body2" color="text.secondary" sx={{ mb: 1 }}>• {line}</Typography>
    ))}
  </Box>
);

export default ShippingInfoBox;
