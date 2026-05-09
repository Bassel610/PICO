import { Stack, Typography, Divider } from '@mui/material';
import { CART_TEXT } from '@/constants/cart.text';

const Row = ({ label, valueNode }) => (
  <Stack direction="row" justifyContent="space-between">
    <Typography variant="body2">{label}</Typography>
    <Typography variant="body2" sx={{ fontWeight: 600 }}>{valueNode}</Typography>
  </Stack>
);

const ShippingValue = ({ shipping }) =>
  shipping === 0
    ? <span style={{ color: 'var(--color-success)' }}>{CART_TEXT.free}</span>
    : `$${shipping.toFixed(2)}`;

const CartTotalsTable = ({ totals, showCount = true, showTax = true }) => (
  <Stack spacing={1}>
    <Row
      label={showCount ? CART_TEXT.subtotalLabel(totals.count) : CART_TEXT.subtotal}
      valueNode={`$${totals.subtotal.toFixed(2)}`}
    />
    <Row label={CART_TEXT.shipping} valueNode={<ShippingValue shipping={totals.shipping} />} />
    {showTax && <Row label={CART_TEXT.tax} valueNode={`$${totals.tax.toFixed(2)}`} />}
    <Divider />
    <Stack direction="row" justifyContent="space-between">
      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{CART_TEXT.total}</Typography>
      <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'var(--color-primary)' }}>
        ${totals.total.toFixed(2)}
      </Typography>
    </Stack>
  </Stack>
);

export default CartTotalsTable;
