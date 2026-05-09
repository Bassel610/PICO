import { Box, Container, Grid, Stack } from '@mui/material';
import SectionHeader from '@/atoms/SectionHeader';
import { HOME_TEXT } from '@/constants/home.text';
import { WHY_HIGHLIGHTS } from '@/constants/home.data';
import RadarPanel from './RadarPanel';
import HighlightItem from './HighlightItem';

const SECTION_SX = {
  py: { xs: 6, md: 10 },
  background: 'linear-gradient(180deg, var(--color-secondary-light) 0%, var(--color-background-default) 100%)',
};

const WhyPicoSpider = () => (
  <Box sx={SECTION_SX}>
    <Container maxWidth="lg">
      <SectionHeader
        subtitle={HOME_TEXT.why.subtitle}
        title={HOME_TEXT.why.title}
        description={HOME_TEXT.why.description}
        centered
      />
      <Grid container spacing={4} alignItems="center" sx={{ mt: 1 }}>
        <Grid item xs={12} md={6}><RadarPanel /></Grid>
        <Grid item xs={12} md={6}>
          <Stack spacing={2}>
            {WHY_HIGHLIGHTS.map((h) => <HighlightItem key={h.title} {...h} />)}
          </Stack>
        </Grid>
      </Grid>
    </Container>
  </Box>
);

export default WhyPicoSpider;
