import { Box, Grid, Typography } from '@mui/material';
import { Lock, LocalShipping, ShoppingCart } from '@mui/icons-material';
import { PAGES_TEXT } from '@/constants/pages.text';

const ICONS = { Lock, LocalShipping, ShoppingCart };
const ICON_NAMES = ['Lock', 'LocalShipping', 'ShoppingCart'];

const Tile = ({ name, color, title, body }) => {
  const Icon = ICONS[name];
  return (
    <Grid item xs={12} sm={4} sx={{ textAlign: 'center' }}>
      <Icon sx={{ fontSize: 40, color: `var(--color-${color})`, mb: 1 }} />
      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>{title}</Typography>
      <Typography variant="body2" color="text.secondary">{body}</Typography>
    </Grid>
  );
};

const CartTrustGrid = () => (
  <Box sx={{ mt: 6 }}>
    <Grid container spacing={3} justifyContent="center">
      {PAGES_TEXT.cart.trustItems.map((item, i) => (
        <Tile key={item.title} name={ICON_NAMES[i]} {...item} />
      ))}
    </Grid>
  </Box>
);

export default CartTrustGrid;
