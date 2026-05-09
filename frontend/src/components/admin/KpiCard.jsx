import { Card, CardContent, Stack, Typography, Box } from '@mui/material';
import { formatKpi } from '@/lib/format';

const ICON_SX = (accent) => ({
  width: 44, height: 44, borderRadius: 2, display: 'grid', placeItems: 'center',
  backgroundColor: accent === 'primary' ? 'var(--color-primary)' : 'var(--color-secondary)',
  color: 'white',
});

const KpiCard = ({ label, value, format, icon: Icon, accent = 'primary' }) => (
  <Card sx={{ borderRadius: 3, height: '100%' }}>
    <CardContent>
      <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
        <Box>
          <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1 }}>{label}</Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, mt: 1 }}>{formatKpi(value, format)}</Typography>
        </Box>
        {Icon && <Box sx={ICON_SX(accent)}><Icon /></Box>}
      </Stack>
    </CardContent>
  </Card>
);

export default KpiCard;
