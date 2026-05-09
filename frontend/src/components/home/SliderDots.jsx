import { Box } from '@mui/material';

const WRAP_SX = {
  position: 'absolute', bottom: { xs: 15, md: 20 }, left: '50%',
  transform: 'translateX(-50%)', display: 'flex', gap: 1, zIndex: 2,
};
const dotSx = (active) => ({
  width: { xs: 8, md: 12 }, height: { xs: 8, md: 12 }, borderRadius: '50%',
  backgroundColor: active ? 'white' : 'rgba(255, 255, 255, 0.5)',
  cursor: 'pointer', transition: 'all 0.3s ease',
  '&:hover': { transform: 'scale(1.2)' },
});

const SliderDots = ({ count, current, onSelect }) => (
  <Box sx={WRAP_SX}>
    {Array.from({ length: count }).map((_, i) => (
      <Box key={i} onClick={() => onSelect(i)} sx={dotSx(current === i)} />
    ))}
  </Box>
);

export default SliderDots;
