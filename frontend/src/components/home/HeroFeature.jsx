import { Box, Typography } from '@mui/material';

const WRAP_SX = {
  display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 1.5 },
  p: { xs: 1.5, sm: 0 }, borderRadius: { xs: 2, sm: 0 },
  backgroundColor: { xs: 'rgba(255, 255, 255, 0.5)', sm: 'transparent' },
  backdropFilter: { xs: 'blur(10px)', sm: 'none' },
  border: { xs: '1px solid rgba(255, 255, 255, 0.2)', sm: 'none' },
};
const ICON_SX = {
  backgroundColor: 'var(--color-secondary)', color: 'var(--color-primary)',
  p: { xs: 1.2, sm: 1 }, borderRadius: 2,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  minWidth: { xs: '44px', sm: 'auto' }, minHeight: { xs: '44px', sm: 'auto' },
};

const HeroFeature = ({ Icon, title, description }) => (
  <Box sx={WRAP_SX}>
    <Box sx={ICON_SX}><Icon /></Box>
    <Box sx={{ flex: 1 }}>
      <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: { xs: '0.85rem', sm: '0.9rem' }, lineHeight: 1.2 }}>
        {title}
      </Typography>
      <Typography variant="caption" sx={{ color: 'var(--color-text-secondary)', fontSize: { xs: '0.75rem', sm: '0.8rem' }, display: 'block' }}>
        {description}
      </Typography>
    </Box>
  </Box>
);

export default HeroFeature;
