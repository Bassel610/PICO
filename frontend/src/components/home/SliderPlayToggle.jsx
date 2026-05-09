import { IconButton } from '@mui/material';
import { PlayArrow, Pause } from '@mui/icons-material';

const SX = {
  position: 'absolute', top: { xs: 15, md: 20 }, right: { xs: 15, md: 20 },
  color: 'white', backgroundColor: 'rgba(0, 0, 0, 0.3)', backdropFilter: 'blur(10px)',
  width: { xs: 35, md: 40 }, height: { xs: 35, md: 40 },
  '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
};

const SliderPlayToggle = ({ playing, onToggle }) => (
  <IconButton onClick={onToggle} sx={SX}>{playing ? <Pause /> : <PlayArrow />}</IconButton>
);

export default SliderPlayToggle;
