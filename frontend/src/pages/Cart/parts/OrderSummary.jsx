import { Paper, Stack, Typography, Button, Box } from '@mui/material';
import { Lock } from '@mui/icons-material';
import SectionTitle from '@/atoms/SectionTitle';
import CartTotalsTable from '@/atoms/CartTotalsTable';
import FreeShippingNotice from '@/components/cart/FreeShippingNotice';
import ShippingInfoBox from './ShippingInfoBox';
import { PAGES_TEXT } from '@/constants/pages.text';

const PAPER_SX = { p: 3, borderRadius: 3, position: 'sticky', top: 100 };
const BTN_SX = {
  backgroundColor: 'var(--color-primary)', color: 'white',
  py: 1.5, fontSize: '1rem', fontWeight: 600, textTransform: 'none', mb: 2,
  '&:hover': { backgroundColor: 'var(--color-primary-dark)' },
};

const CartOrderSummary = ({ totals, onCheckout }) => (
  <Paper sx={PAPER_SX}>
    <SectionTitle sx={{ mb: 3 }}>{PAGES_TEXT.cart.summaryTitle}</SectionTitle>
    <Box sx={{ mb: 3 }}>
      <CartTotalsTable totals={totals} />
    </Box>
    <FreeShippingNotice subtotal={totals.subtotal} sx={{ mb: 3 }} />
    <Button variant="contained" fullWidth size="large" onClick={onCheckout} startIcon={<Lock />} sx={BTN_SX}>
      {PAGES_TEXT.cart.secureCheckout}
    </Button>
    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
      <Lock sx={{ fontSize: 16, color: 'var(--color-success)' }} />
      <Typography variant="caption" color="text.secondary">{PAGES_TEXT.cart.sslNotice}</Typography>
    </Stack>
    <ShippingInfoBox />
  </Paper>
);

export default CartOrderSummary;
