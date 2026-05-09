import { Box, Grid, Typography } from '@mui/material';
import { TRUST_STATS } from '@/constants/home.data';

const WRAP_SX = { mt: 6, p: 4, backgroundColor: 'var(--color-secondary-light)', borderRadius: 3, textAlign: 'center' };

const TrustStats = () => (
  <Box sx={WRAP_SX}>
    <Grid container spacing={4} alignItems="center">
      {TRUST_STATS.map((s) => (
        <Grid item xs={12} sm={3} key={s.label}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'var(--color-primary)' }}>{s.value}</Typography>
          <Typography variant="body2" sx={{ color: 'var(--color-text-secondary)' }}>{s.label}</Typography>
        </Grid>
      ))}
    </Grid>
  </Box>
);

export default TrustStats;
