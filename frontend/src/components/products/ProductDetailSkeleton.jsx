import { Container, Grid, Stack } from '@mui/material';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const ProductDetailSkeleton = () => (
  <Container maxWidth="lg" sx={{ py: 4 }}>
    <Skeleton width={180} height={20} style={{ marginBottom: 24 }} />
    <Grid container spacing={4}>
      <Grid item xs={12} md={6}>
        <Skeleton height={420} style={{ borderRadius: 12 }} />
        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} width={80} height={80} style={{ borderRadius: 8 }} />
          ))}
        </Stack>
      </Grid>
      <Grid item xs={12} md={6}>
        <Skeleton height={36} width="80%" style={{ marginBottom: 12 }} />
        <Skeleton height={20} width="40%" style={{ marginBottom: 24 }} />
        <Skeleton height={48} width={160} style={{ marginBottom: 16 }} />
        <Skeleton count={3} style={{ marginBottom: 8 }} />
        <Stack direction="row" spacing={1} sx={{ my: 3 }}>
          <Skeleton width={70} height={28} style={{ borderRadius: 14 }} />
          <Skeleton width={70} height={28} style={{ borderRadius: 14 }} />
          <Skeleton width={70} height={28} style={{ borderRadius: 14 }} />
        </Stack>
        <Skeleton height={56} style={{ borderRadius: 12 }} />
      </Grid>
    </Grid>
  </Container>
);

export default ProductDetailSkeleton;
