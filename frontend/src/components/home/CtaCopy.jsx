import { Typography, Stack, Button, Grid } from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { HOME_TEXT } from '@/constants/home.text';
import { CTA_BENEFITS } from '@/constants/home.data';
import BenefitTile from './BenefitTile';

const PRIMARY_SX = {
  backgroundColor: 'white', color: 'var(--color-primary)',
  px: 4, py: 1.5, fontSize: '1rem', fontWeight: 600, borderRadius: 3, textTransform: 'none',
  boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
  '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.95)' },
};
const OUTLINED_SX = {
  borderColor: 'white', color: 'white',
  px: 4, py: 1.5, fontSize: '1rem', fontWeight: 600, borderRadius: 3, textTransform: 'none', borderWidth: '2px',
  '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.1)', borderColor: 'white', borderWidth: '2px' },
};

const CtaCopy = () => (
  <>
    <Typography variant="overline" sx={{ color: 'rgba(255, 255, 255, 0.8)', fontWeight: 600, letterSpacing: '0.1em', fontSize: '0.9rem', mb: 2, display: 'block' }}>
      {HOME_TEXT.cta.overline}
    </Typography>
    <Typography variant="h2" sx={{ fontWeight: 800, mb: 3, fontSize: { xs: '2rem', md: '2.5rem', lg: '3rem' }, lineHeight: 1.2 }}>
      {HOME_TEXT.cta.title}
    </Typography>
    <Typography variant="h6" sx={{ mb: 4, fontSize: { xs: '1rem', md: '1.2rem' }, lineHeight: 1.6, fontWeight: 400, color: 'rgba(255, 255, 255, 0.9)' }}>
      {HOME_TEXT.cta.subtitle}
    </Typography>
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 4 }}>
      <Button variant="contained" size="large" startIcon={<ShoppingCart />} sx={PRIMARY_SX}>{HOME_TEXT.cta.primary}</Button>
      <Button variant="outlined" size="large" sx={OUTLINED_SX}>{HOME_TEXT.cta.secondary}</Button>
    </Stack>
    <Grid container spacing={3}>
      {CTA_BENEFITS.map((b) => (
        <Grid item xs={6} sm={3} key={b.title}><BenefitTile {...b} /></Grid>
      ))}
    </Grid>
  </>
);

export default CtaCopy;
