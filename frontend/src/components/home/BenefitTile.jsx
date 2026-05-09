import { Box, Typography } from '@mui/material';

const ICON_SX = {
  backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)',
  borderRadius: 2, p: 1.5, mb: 1,
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
};

const BenefitTile = ({ Icon, title, description }) => (
  <Box sx={{ textAlign: 'center' }}>
    <Box sx={ICON_SX}><Icon /></Box>
    <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: '0.85rem', mb: 0.5 }}>{title}</Typography>
    <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.75rem' }}>{description}</Typography>
  </Box>
);

export default BenefitTile;
