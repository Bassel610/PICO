import { Card, CardContent, Stack, Typography, Box } from '@mui/material';

const formatValue = (value, format) => {
  if (value == null) return '—';
  if (format === 'currency') return `$${Number(value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  if (format === 'integer') return Number(value).toLocaleString();
  return String(value);
};

export default function KpiCard({ label, value, format, icon: Icon, accent = 'primary' }) {
  return (
    <Card sx={{ borderRadius: 3, height: '100%' }}>
      <CardContent>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
          <Box>
            <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1 }}>
              {label}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, mt: 1 }}>
              {formatValue(value, format)}
            </Typography>
          </Box>
          {Icon && (
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: 2,
                display: 'grid',
                placeItems: 'center',
                backgroundColor: accent === 'primary' ? 'var(--color-primary)' : 'var(--color-secondary)',
                color: 'white',
              }}
            >
              <Icon />
            </Box>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
