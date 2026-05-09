import { Box, Typography } from '@mui/material';
import { HOME_TEXT } from '@/constants/home.text';
import HeroCta from './HeroCta';
import HeroFeatures from './HeroFeatures';

const TITLE_SX = {
  fontWeight: 800, color: 'var(--color-text-primary)', mb: 3,
  fontSize: { xs: '2.5rem', md: '3.5rem', lg: '4rem' }, lineHeight: 1.1,
  '& .highlight': {
    color: 'var(--color-primary)', position: 'relative',
    '&::after': {
      content: '""', position: 'absolute', bottom: '10%', left: 0, right: 0,
      height: '20%', backgroundColor: 'var(--color-secondary)', zIndex: -1, borderRadius: '4px',
    },
  },
};
const OVERLINE_SX = {
  color: 'var(--color-primary)', fontWeight: 600, letterSpacing: '0.1em', fontSize: '0.9rem', mb: 2, display: 'block',
};
const SUBTITLE_SX = {
  color: 'var(--color-text-secondary)', mb: 4,
  fontSize: { xs: '1.1rem', md: '1.3rem' }, lineHeight: 1.5, fontWeight: 400,
};

const HeroCopy = () => (
  <Box sx={{ pr: { md: 4 } }}>
    <Typography variant="overline" sx={OVERLINE_SX}>{HOME_TEXT.hero.overline}</Typography>
    <Typography variant="h1" sx={TITLE_SX}>
      {HOME_TEXT.hero.titleLeft}<span className="highlight">{HOME_TEXT.hero.titleHighlight}</span>{HOME_TEXT.hero.titleRight}
    </Typography>
    <Typography variant="h5" sx={SUBTITLE_SX}>{HOME_TEXT.hero.subtitle}</Typography>
    <HeroCta />
    <HeroFeatures />
  </Box>
);

export default HeroCopy;
