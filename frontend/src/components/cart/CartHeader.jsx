import { Box, Stack, IconButton, Typography, Badge } from '@mui/material';
import { Close, ShoppingCart } from '@mui/icons-material';

const HEADER_SX = {
  p: 2, borderBottom: '1px solid var(--color-border-light)',
  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
};
const BADGE_SX = { '& .MuiBadge-badge': { backgroundColor: 'var(--color-primary)', color: 'white' } };

const CartHeader = ({ title, count, onClose, showBadge = true }) => (
  <Box sx={HEADER_SX}>
    <Stack direction="row" alignItems="center" spacing={1}>
      <ShoppingCart color="primary" />
      <Typography variant="h6" sx={{ fontWeight: 600 }}>{title}</Typography>
      {showBadge && <Badge badgeContent={count} color="primary" sx={BADGE_SX} />}
    </Stack>
    <IconButton onClick={onClose} size="small"><Close /></IconButton>
  </Box>
);

export default CartHeader;
