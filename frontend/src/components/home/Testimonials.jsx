import { Box, Container, Grid } from '@mui/material';
import SectionHeader from '@/atoms/SectionHeader';
import { HOME_TEXT } from '@/constants/home.text';
import { TESTIMONIALS } from '@/constants/home.data';
import TestimonialCard from './TestimonialCard';
import TrustStats from './TrustStats';

const Testimonials = () => (
  <Box sx={{ py: { xs: 6, md: 8 }, backgroundColor: 'var(--color-background-default)' }}>
    <Container maxWidth="lg">
      <SectionHeader
        subtitle={HOME_TEXT.testimonials.subtitle}
        title={HOME_TEXT.testimonials.title}
        description={HOME_TEXT.testimonials.description}
        centered
      />
      <Grid container spacing={3}>
        {TESTIMONIALS.map((t) => (
          <Grid item xs={12} md={6} lg={4} key={t.id}><TestimonialCard testimonial={t} /></Grid>
        ))}
      </Grid>
      <TrustStats />
    </Container>
  </Box>
);

export default Testimonials;
