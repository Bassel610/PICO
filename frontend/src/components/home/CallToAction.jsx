import { Box, Container, Grid } from '@mui/material';
import CtaCopy from './CtaCopy';
import NewsletterCard from './NewsletterCard';

const SECTION_SX = {
  py: { xs: 6, md: 8 },
  background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)',
  color: 'white', position: 'relative', overflow: 'hidden',
};

const CallToAction = () => (
  <Box sx={SECTION_SX}>
    <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
      <Grid container spacing={6} alignItems="center">
        <Grid item xs={12} lg={6}><CtaCopy /></Grid>
        <Grid item xs={12} lg={6}><NewsletterCard /></Grid>
      </Grid>
    </Container>
  </Box>
);

export default CallToAction;
