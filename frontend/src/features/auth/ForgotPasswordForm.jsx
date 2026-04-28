import { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Link,
  Alert,
  InputAdornment,
  Stack,
  CircularProgress,
} from '@mui/material';
import {
  Email,
  ArrowBack,
  CheckCircle,
} from '@mui/icons-material';
import AuthService from '@/features/auth/authService';

const ForgotPasswordForm = ({ onSwitchToLogin, onClose }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (value) => {
    setEmail(value);
    if (error) setError('');
  };

  const validateForm = () => {
    if (!email.trim()) {
      setError('Email is required');
      return false;
    }
    
    if (!AuthService.validateEmail(email)) {
      setError('Please enter a valid email address');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const result = await AuthService.resetPassword(email.trim());
      setSuccess(true);
      setMessage(result.message);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => {
    setSuccess(false);
    setMessage('');
    setError('');
    setEmail('');
    onSwitchToLogin();
  };

  if (success) {
    return (
      <Box sx={{ width: '100%', maxWidth: 400, mx: 'auto', textAlign: 'center' }}>
        {/* Success State */}
        <CheckCircle 
          sx={{ 
            fontSize: 80, 
            color: 'var(--color-success)', 
            mb: 3,
            animation: 'pulse 2s infinite',
            '@keyframes pulse': {
              '0%': { transform: 'scale(1)' },
              '50%': { transform: 'scale(1.05)' },
              '100%': { transform: 'scale(1)' },
            },
          }} 
        />
        
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          Check Your Email
        </Typography>
        
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          {message}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Didn't receive the email? Check your spam folder or try again.
        </Typography>

        <Stack spacing={2}>
          <Button
            variant="contained"
            onClick={() => handleSubmit({ preventDefault: () => {} })}
            disabled={isLoading}
            sx={{
              backgroundColor: 'var(--color-primary)',
              color: 'white',
              py: 1.5,
              fontSize: '1rem',
              fontWeight: 600,
              borderRadius: 2,
              textTransform: 'none',
              '&:hover': {
                backgroundColor: 'var(--color-primary-dark)',
              },
            }}
          >
            {isLoading ? (
              <Stack direction="row" alignItems="center" spacing={1}>
                <CircularProgress size={20} color="inherit" />
                <span>Resending...</span>
              </Stack>
            ) : (
              'Resend Email'
            )}
          </Button>

          <Button
            variant="outlined"
            startIcon={<ArrowBack />}
            onClick={handleBackToLogin}
            sx={{
              borderColor: 'var(--color-primary)',
              color: 'var(--color-primary)',
              py: 1.5,
              fontSize: '1rem',
              fontWeight: 600,
              borderRadius: 2,
              textTransform: 'none',
              '&:hover': {
                backgroundColor: 'var(--color-secondary-light)',
              },
            }}
          >
            Back to Sign In
          </Button>
        </Stack>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', maxWidth: 400, mx: 'auto' }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Forgot Password?
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Enter your email address and we'll send you a link to reset your password
        </Typography>
      </Box>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      {/* Reset Form */}
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={3}>
          {/* Email Field */}
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => handleChange(e.target.value)}
            error={!!error}
            disabled={isLoading}
            placeholder="Enter your email address"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Email color="action" />
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
              },
            }}
          />

          {/* Reset Button */}
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={isLoading}
            sx={{
              backgroundColor: 'var(--color-primary)',
              color: 'white',
              py: 1.5,
              fontSize: '1rem',
              fontWeight: 600,
              borderRadius: 2,
              textTransform: 'none',
              '&:hover': {
                backgroundColor: 'var(--color-primary-dark)',
              },
              '&:disabled': {
                backgroundColor: 'var(--color-neutral-400)',
              },
            }}
          >
            {isLoading ? (
              <Stack direction="row" alignItems="center" spacing={1}>
                <CircularProgress size={20} color="inherit" />
                <span>Sending...</span>
              </Stack>
            ) : (
              'Send Reset Link'
            )}
          </Button>

          {/* Back to Login */}
          <Button
            variant="text"
            startIcon={<ArrowBack />}
            onClick={handleBackToLogin}
            disabled={isLoading}
            sx={{
              color: 'var(--color-primary)',
              py: 1,
              fontSize: '1rem',
              fontWeight: 600,
              textTransform: 'none',
              '&:hover': {
                backgroundColor: 'var(--color-secondary-light)',
              },
            }}
          >
            Back to Sign In
          </Button>
        </Stack>
      </Box>

      {/* Help Text */}
      <Box sx={{ textAlign: 'center', mt: 4, p: 3, backgroundColor: 'var(--color-background-light)', borderRadius: 2 }}>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          <strong>Need help?</strong>
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Contact our support team at{' '}
          <Link href="mailto:support@pico.com" sx={{ color: 'var(--color-primary)' }}>
            support@pico.com
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default ForgotPasswordForm;
