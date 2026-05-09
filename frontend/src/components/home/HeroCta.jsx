import { Stack, Button } from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { HOME_TEXT } from '@/constants/home.text';

const PRIMARY_SX = {
  backgroundColor: 'var(--color-primary)', color: 'white',
  px: { xs: 3, md: 4 }, py: { xs: 1.2, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' },
  fontWeight: 600, borderRadius: 3, textTransform: 'none',
  boxShadow: '0 8px 25px var(--shadow-brand)',
  width: { xs: '100%', sm: 'auto' },
  '&:hover': { backgroundColor: 'var(--color-primary-dark)' },
};
const OUTLINED_SX = {
  borderColor: 'var(--color-primary)', color: 'var(--color-primary)',
  px: { xs: 3, md: 4 }, py: { xs: 1.2, md: 1.5 }, fontSize: { xs: '0.9rem', md: '1rem' },
  fontWeight: 600, borderRadius: 3, textTransform: 'none', borderWidth: '2px',
  width: { xs: '100%', sm: 'auto' },
  '&:hover': { backgroundColor: 'var(--color-primary)', color: 'white', borderWidth: '2px' },
};

const HeroCta = () => {
  const navigate = useNavigate();
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 4 }}>
      <Button variant="contained" size="large" startIcon={<ShoppingCart />} onClick={() => navigate('/products')} sx={PRIMARY_SX}>
        {HOME_TEXT.hero.cta}
      </Button>
      <Button variant="outlined" size="large" onClick={() => navigate('/about')} sx={OUTLINED_SX}>
        {HOME_TEXT.hero.secondary}
      </Button>
    </Stack>
  );
};

export default HeroCta;
