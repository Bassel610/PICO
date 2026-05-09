import { Stack, Box, Typography } from '@mui/material';

const ICON_SX = {
  flexShrink: 0, width: 44, height: 44, borderRadius: 2,
  display: 'grid', placeItems: 'center',
  backgroundColor: 'var(--color-secondary)', color: 'var(--color-primary-dark)',
};

const HighlightItem = ({ Icon, title, detail }) => (
  <Stack direction="row" spacing={2} alignItems="flex-start">
    <Box sx={ICON_SX}><Icon /></Box>
    <Box>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>{title}</Typography>
      <Typography variant="body2" sx={{ color: 'var(--color-text-secondary)' }}>{detail}</Typography>
    </Box>
  </Stack>
);

export default HighlightItem;
