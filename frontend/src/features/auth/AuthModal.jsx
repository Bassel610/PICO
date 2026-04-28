import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  IconButton,
  Box,
  Slide,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { Close } from '@mui/icons-material';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import ForgotPasswordForm from './ForgotPasswordForm';

const Transition = (props) => {
  return <Slide direction="up" {...props} />;
};

const AuthModal = ({ open, onClose, initialMode = 'login' }) => {
  const [mode, setMode] = useState(initialMode);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleSwitchToLogin = () => setMode('login');
  const handleSwitchToRegister = () => setMode('register');
  const handleSwitchToForgotPassword = () => setMode('forgot-password');

  const handleClose = () => {
    setMode('login'); // Reset to login when closing
    onClose();
  };

  const renderContent = () => {
    switch (mode) {
      case 'register':
        return (
          <RegisterForm
            onSwitchToLogin={handleSwitchToLogin}
            onClose={handleClose}
          />
        );
      case 'forgot-password':
        return (
          <ForgotPasswordForm
            onSwitchToLogin={handleSwitchToLogin}
            onClose={handleClose}
          />
        );
      case 'login':
      default:
        return (
          <LoginForm
            onSwitchToRegister={handleSwitchToRegister}
            onForgotPassword={handleSwitchToForgotPassword}
            onClose={handleClose}
          />
        );
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      TransitionComponent={Transition}
      maxWidth="sm"
      fullWidth
      fullScreen={isMobile}
      sx={{
        '& .MuiDialog-paper': {
          borderRadius: isMobile ? 0 : 3,
          maxHeight: isMobile ? '100vh' : '90vh',
          overflow: 'hidden',
        },
      }}
    >
      {/* Close Button */}
      <Box
        sx={{
          position: 'absolute',
          top: 16,
          right: 16,
          zIndex: 1,
        }}
      >
        <IconButton
          onClick={handleClose}
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 1)',
            },
          }}
        >
          <Close />
        </IconButton>
      </Box>

      {/* Content */}
      <DialogContent
        sx={{
          p: { xs: 3, sm: 4, md: 5 },
          overflow: 'auto',
          display: 'flex',
          flexDirection: 'column',
          minHeight: isMobile ? '100vh' : 'auto',
        }}
      >
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            py: { xs: 2, sm: 0 },
          }}
        >
          {renderContent()}
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
