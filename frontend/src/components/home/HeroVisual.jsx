import { Box, Typography } from '@mui/material';
import { useMainContext } from '@/store/MainContext';
import { HOME_TEXT } from '@/constants/home.text';

const WRAP_SX = {
  position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center',
  height: { xs: '300px', md: '500px' },
};
const RING_SX = (size, gradient, opacity, duration, reverse) => ({
  position: 'absolute', width: `${size}%`, height: `${size}%`, borderRadius: '50%',
  background: gradient, opacity,
  animation: `float ${duration}s ease-in-out infinite${reverse ? ' reverse' : ''}`,
  '@keyframes float': {
    '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-20px)' },
  },
});

const HeroVisual = () => {
  const { logoTrans } = useMainContext();
  return (
    <Box sx={WRAP_SX}>
      <Box sx={RING_SX(80, 'linear-gradient(135deg, var(--color-secondary) 0%, var(--color-secondary-light) 100%)', 0.3, 6, false)} />
      <Box sx={RING_SX(60, 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%)', 0.1, 4, true)} />
      <Box sx={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        <img src={logoTrans} alt={HOME_TEXT.hero.alt} style={{ maxWidth: '200px', filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.1))' }} />
        <Typography variant="h6" sx={{ mt: 2, color: 'var(--color-primary)', fontWeight: 600, fontSize: '1.2rem' }}>
          {HOME_TEXT.hero.brand}
        </Typography>
      </Box>
    </Box>
  );
};

export default HeroVisual;
