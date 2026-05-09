import { useState } from 'react';
import { Dialog, DialogContent, Box, useTheme, useMediaQuery } from '@mui/material';
import AuthSlideTransition from './AuthSlideTransition';
import AuthModalCloseButton from './AuthModalCloseButton';
import AuthModalContent from './AuthModalContent';

const dialogSx = (isMobile) => ({
  '& .MuiDialog-paper': {
    borderRadius: isMobile ? 0 : 3,
    maxHeight: isMobile ? '100vh' : '90vh',
    overflow: 'hidden',
  },
});
const contentSx = (isMobile) => ({
  p: { xs: 3, sm: 4, md: 5 },
  overflow: 'auto',
  display: 'flex',
  flexDirection: 'column',
  minHeight: isMobile ? '100vh' : 'auto',
});
const innerSx = { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', py: { xs: 2, sm: 0 } };

const AuthModal = ({ open, onClose, initialMode = 'login' }) => {
  const [mode, setMode] = useState(initialMode);
  const isMobile = useMediaQuery(useTheme().breakpoints.down('sm'));

  const handleClose = () => { setMode('login'); onClose(); };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      TransitionComponent={AuthSlideTransition}
      maxWidth="sm"
      fullWidth
      fullScreen={isMobile}
      sx={dialogSx(isMobile)}
    >
      <AuthModalCloseButton onClick={handleClose} />
      <DialogContent sx={contentSx(isMobile)}>
        <Box sx={innerSx}>
          <AuthModalContent mode={mode} onSwitch={setMode} onClose={handleClose} />
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
