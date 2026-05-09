import { IconButton } from '@mui/material';
import { Favorite, FavoriteBorder } from '@mui/icons-material';

const SX = (active) => ({
  backgroundColor: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  color: active ? 'var(--color-error)' : 'var(--color-neutral-600)',
  transition: 'all 0.3s ease',
  '&:hover': { backgroundColor: 'white', transform: 'scale(1.1)' },
});

const WishlistIconButton = ({ active, onClick, sx }) => (
  <IconButton onClick={onClick} sx={{ ...SX(active), ...sx }}>
    {active ? <Favorite /> : <FavoriteBorder />}
  </IconButton>
);

export default WishlistIconButton;
