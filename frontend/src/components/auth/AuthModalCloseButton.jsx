import { Box, IconButton } from '@mui/material';
import { Close } from '@mui/icons-material';

const WRAP_SX = { position: 'absolute', top: 16, right: 16, zIndex: 1 };
const BTN_SX = {
  backgroundColor: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  '&:hover': { backgroundColor: 'rgba(255, 255, 255, 1)' },
};

const AuthModalCloseButton = ({ onClick }) => (
  <Box sx={WRAP_SX}>
    <IconButton onClick={onClick} sx={BTN_SX}>
      <Close />
    </IconButton>
  </Box>
);

export default AuthModalCloseButton;
