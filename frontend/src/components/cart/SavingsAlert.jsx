import { Alert, Typography } from '@mui/material';
import { totalSavings } from '@/lib/cart.calc';
import { CART_TEXT } from '@/constants/cart.text';

const SavingsAlert = ({ cart }) => {
  const savings = totalSavings(cart);
  if (savings <= 0) return null;
  return (
    <Alert severity="success" sx={{ mt: 3, borderRadius: 2 }}>
      <Typography variant="body2">{CART_TEXT.savingsLabel(savings)}</Typography>
    </Alert>
  );
};

export default SavingsAlert;
