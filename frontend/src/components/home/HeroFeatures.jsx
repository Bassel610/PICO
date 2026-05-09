import { Stack } from '@mui/material';
import { HERO_FEATURES } from '@/constants/home.data';
import HeroFeature from './HeroFeature';

const SX = { '& > *': { flex: { sm: 1 } } };

const HeroFeatures = () => (
  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 2, sm: 3 }} sx={SX}>
    {HERO_FEATURES.map((f) => <HeroFeature key={f.title} {...f} />)}
  </Stack>
);

export default HeroFeatures;
