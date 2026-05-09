import { Card, CardContent, Skeleton, Stack } from '@mui/material';

const CARD_SX = {
  height: '100%', display: 'flex', flexDirection: 'column',
  borderRadius: 3, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
};

const ProductCardSkeleton = () => (
  <Card sx={CARD_SX}>
    <Skeleton variant="rectangular" height={200} />
    <CardContent sx={{ flexGrow: 1, p: 2 }}>
      <Skeleton variant="text" height={24} sx={{ mb: 1 }} />
      <Skeleton variant="text" height={20} width="60%" sx={{ mb: 1 }} />
      <Skeleton variant="text" height={20} width="40%" sx={{ mb: 2 }} />
      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        <Skeleton variant="rectangular" width={60} height={24} />
        <Skeleton variant="rectangular" width={80} height={24} />
      </Stack>
      <Skeleton variant="rectangular" height={36} />
    </CardContent>
  </Card>
);

export default ProductCardSkeleton;
