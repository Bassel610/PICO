import { Box, Typography, Button } from '@mui/material';

const ICON_SX = { fontSize: 64, color: 'var(--color-neutral-400)', mb: 2 };
const BTN_SX = { backgroundColor: 'var(--color-primary)', textTransform: 'none' };

const EmptyState = ({ icon: Icon, title, body, ctaLabel, onCta }) => (
  <Box sx={{ textAlign: 'center', py: 6, px: 3 }}>
    {Icon && <Icon sx={ICON_SX} />}
    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>{title}</Typography>
    {body && <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>{body}</Typography>}
    {ctaLabel && onCta && (
      <Button variant="contained" onClick={onCta} sx={BTN_SX}>{ctaLabel}</Button>
    )}
  </Box>
);

export default EmptyState;
