import { Box, Typography } from '@mui/material';
import { useMainContext } from '@/store/MainContext';
import { useAutoPlayCarousel } from '@/hooks/useAutoPlayCarousel';
import { topRated } from '@/lib/home.calc';
import { HOME_TEXT } from '@/constants/home.text';
import SliderNav from './SliderNav';
import SliderDots from './SliderDots';
import SliderPlayToggle from './SliderPlayToggle';
import SliderInfo from './SliderInfo';

const WRAP_SX = {
  position: 'relative', width: '100%',
  height: { xs: '400px', md: '600px' }, margin: 'auto', overflow: 'hidden',
  borderRadius: { xs: 0, md: 2 }, boxShadow: { xs: 'none', md: '0 8px 32px rgba(0,0,0,0.1)' },
};
const IMG_SX = { width: '100%', height: '100%', objectFit: 'cover', transition: 'all 0.6s ease-in-out' };
const OVERLAY_SX = { position: 'absolute', inset: 0, background: 'linear-gradient(45deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.3) 100%)' };
const EMPTY_SX = {
  width: '100%', height: '500px',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  backgroundColor: 'var(--color-neutral-100)',
};

const Slider = () => {
  const { products } = useMainContext();
  const featured = topRated(products);
  const carousel = useAutoPlayCarousel(featured.length);

  if (featured.length === 0) {
    return (
      <Box sx={EMPTY_SX}>
        <Typography variant="h6" color="text.secondary">{HOME_TEXT.slider.empty}</Typography>
      </Box>
    );
  }
  const product = featured[carousel.index];
  return (
    <Box sx={WRAP_SX}>
      <Box component="img" src={product.image} alt={product.name} sx={IMG_SX} />
      <Box sx={OVERLAY_SX} />
      <SliderInfo product={product} />
      <SliderNav onPrev={carousel.prev} onNext={carousel.next} />
      <SliderPlayToggle playing={carousel.playing} onToggle={carousel.toggle} />
      <SliderDots count={featured.length} current={carousel.index} onSelect={carousel.set} />
    </Box>
  );
};

export default Slider;
