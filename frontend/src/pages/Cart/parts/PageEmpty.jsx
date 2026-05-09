import { Paper, Typography, Button, Box } from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { PAGES_TEXT } from '@/constants/pages.text';

const PAPER_SX = { p: 6, textAlign: 'center', borderRadius: 3 };
const BTN_SX = {
  backgroundColor: 'var(--color-primary)', px: 4, py: 1.5, fontSize: '1rem', textTransform: 'none',
};

const CartPageEmpty = ({ onStart }) => (
  <Paper sx={PAPER_SX}>
    <ShoppingCart sx={{ fontSize: 80, color: 'var(--color-neutral-400)', mb: 2 }} />
    <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>{PAGES_TEXT.cart.emptyHero.split('.')[0]}</Typography>
    <Box sx={{ mb: 4 }}>
      <Typography variant="body1" color="text.secondary">{PAGES_TEXT.cart.emptyHero}</Typography>
    </Box>
    <Button variant="contained" size="large" onClick={onStart} sx={BTN_SX}>
      {PAGES_TEXT.cart.startShopping}
    </Button>
  </Paper>
);

export default CartPageEmpty;
