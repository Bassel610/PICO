import { Box, Typography, Button } from '@mui/material';
import { HOME_TEXT } from '@/constants/home.text';

const WRAP_SX = {
  position: 'absolute', bottom: { xs: 80, md: 80 },
  left: { xs: 16, md: 40 }, right: { xs: 16, md: '50%' },
  color: 'white', zIndex: 2,
  backgroundColor: { xs: 'rgba(0,0,0,0.3)', md: 'transparent' },
  backdropFilter: { xs: 'blur(10px)', md: 'none' },
  borderRadius: { xs: 2, md: 0 }, p: { xs: 2, md: 0 },
};
const TITLE_SX = { fontWeight: 700, mb: 1, fontSize: { xs: '1.5rem', md: '2.5rem' } };
const DESC_SX = { mb: 2, fontSize: { xs: '0.9rem', md: '1.1rem' }, display: { xs: 'none', sm: 'block' } };
const PRICE_SX = { fontWeight: 700, color: 'var(--color-secondary-light)', fontSize: { xs: '1.2rem', md: '1.5rem' } };
const STRIKE_SX = { textDecoration: 'line-through', color: 'rgba(255,255,255,0.7)' };
const BTN_SX = {
  backgroundColor: 'var(--color-primary)', color: 'white',
  px: { xs: 2, md: 3 }, py: { xs: 1, md: 1.5 }, fontSize: { xs: '0.8rem', md: '1rem' },
  fontWeight: 600, borderRadius: 2, textTransform: 'none',
  '&:hover': { backgroundColor: 'var(--color-primary-dark)' },
};

const SliderInfo = ({ product }) => (
  <Box sx={WRAP_SX}>
    <Typography variant="h3" sx={TITLE_SX}>{product.name}</Typography>
    <Typography variant="body1" sx={DESC_SX}>{product.description}</Typography>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
      <Typography variant="h5" sx={PRICE_SX}>${product.price}</Typography>
      {product.originalPrice > product.price && (
        <Typography variant="body2" sx={STRIKE_SX}>${product.originalPrice}</Typography>
      )}
    </Box>
    <Button variant="contained" sx={BTN_SX}>{HOME_TEXT.slider.cta}</Button>
  </Box>
);

export default SliderInfo;
