import { IconButton } from '@mui/material';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';

const NAV_SX = (side) => ({
  position: 'absolute', top: '50%', [side]: { xs: 10, md: 20 },
  transform: 'translateY(-50%)',
  color: 'white', backgroundColor: 'rgba(255, 255, 255, 0.2)',
  backdropFilter: 'blur(10px)', border: '1px solid rgba(255, 255, 255, 0.3)',
  width: { xs: 40, md: 50 }, height: { xs: 40, md: 50 },
  '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.3)' },
});

const SliderNav = ({ onPrev, onNext }) => (
  <>
    <IconButton onClick={onPrev} sx={NAV_SX('left')}><ChevronLeft /></IconButton>
    <IconButton onClick={onNext} sx={NAV_SX('right')}><ChevronRight /></IconButton>
  </>
);

export default SliderNav;
