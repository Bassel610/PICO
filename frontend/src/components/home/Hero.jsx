import { Box, Container, Grid } from '@mui/material';
import HeroCopy from './HeroCopy';
import HeroVisual from './HeroVisual';

const SECTION_SX = {
  background: 'var(--gradient-background)',
  minHeight: { xs: '70vh', md: '80vh' },
  display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden',
};

const Hero = () => (
  <Box sx={SECTION_SX}>
    <Container maxWidth="lg">
      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} md={6}><HeroCopy /></Grid>
        <Grid item xs={12} md={6}><HeroVisual /></Grid>
      </Grid>
    </Container>
  </Box>
);

export default Hero;
