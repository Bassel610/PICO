import { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Link,
  Alert,
  InputAdornment,
  IconButton,
  FormControlLabel,
  Checkbox,
  Divider,
  Stack,
  CircularProgress,
} from '@mui/material';
import {
  Email,
  Lock,
  Visibility,
  VisibilityOff,
  Google,
  Facebook,
  Apple,
} from '@mui/icons-material';
import { useMainContext } from '../Context/context';
import AuthService from '../services/authService';

const LoginForm = ({ onSwitchToRegister, onForgotPassword, onClose }) => {
  const { setUser, setLoading } = useMainContext();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [generalError, setGeneralError] = useState('');

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear field error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
    
    // Clear general error
    if (generalError) {
      setGeneralError('');
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!AuthService.validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setGeneralError('');

    try {
      const result = await AuthService.login(formData.email, formData.password);
      
      // Update user in context
      setUser(result.user);
      
      // Close login modal
      onClose?.();
      
    } catch (error) {
      setGeneralError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    setIsLoading(true);
    setGeneralError('');

    try {
      // Simulate social login
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // For demo, create a mock social user
      const mockUser = {
        id: Date.now(),
        email: `user@${provider}.com`,
        firstName: 'Social',
        lastName: 'User',
        avatar: `https://ui-avatars.com/api/?name=Social+User&background=A61A35&color=fff&size=150`,
        isEmailVerified: true,
        preferences: {
          newsletter: true,
          notifications: true,
          theme: 'light',
        },
      };

      setUser(mockUser);
      onClose?.();
      
    } catch (error) {
      setGeneralError(`Failed to login with ${provider}. Please try again.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box sx={{ width: '100%', maxWidth: 400, mx: 'auto' }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Welcome Back
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Sign in to your account to continue
        </Typography>
      </Box>

      {/* General Error */}
      {generalError && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          {generalError}
        </Alert>
      )}

      {/* Login Form */}
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={3}>
          {/* Email Field */}
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            error={!!errors.email}
            helperText={errors.email}
            disabled={isLoading}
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

          {/* Password Field */}
          <TextField
            fullWidth
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={(e) => handleChange('password', e.target.value)}
            error={!!errors.password}
            helperText={errors.password}
            disabled={isLoading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock color="action" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    disabled={isLoading}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
              },
            }}
          />

          {/* Remember Me & Forgot Password */}
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.rememberMe}
                  onChange={(e) => handleChange('rememberMe', e.target.checked)}
                  disabled={isLoading}
                  sx={{
                    color: 'var(--color-primary)',
                    '&.Mui-checked': {
                      color: 'var(--color-primary)',
                    },
                  }}
                />
              }
              label="Remember me"
            />
            <Link
              component="button"
              type="button"
              variant="body2"
              onClick={onForgotPassword}
              disabled={isLoading}
              sx={{
                color: 'var(--color-primary)',
                textDecoration: 'none',
                '&:hover': {
                  textDecoration: 'underline',
                },
              }}
            >
              Forgot password?
            </Link>
          </Stack>

          {/* Login Button */}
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
                <span>Signing in...</span>
              </Stack>
            ) : (
              'Sign In'
            )}
          </Button>
        </Stack>
      </Box>

      {/* Divider */}
      <Box sx={{ my: 3 }}>
        <Divider>
          <Typography variant="body2" color="text.secondary">
            Or continue with
          </Typography>
        </Divider>
      </Box>

      {/* Social Login Buttons */}
      <Stack spacing={2}>
        <Button
          variant="outlined"
          size="large"
          startIcon={<Google />}
          onClick={() => handleSocialLogin('google')}
          disabled={isLoading}
          sx={{
            borderColor: 'var(--color-border-light)',
            color: 'var(--color-text-primary)',
            py: 1.5,
            borderRadius: 2,
            textTransform: 'none',
            '&:hover': {
              backgroundColor: 'var(--color-background-light)',
              borderColor: 'var(--color-primary)',
            },
          }}
        >
          Continue with Google
        </Button>

        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            size="large"
            startIcon={<Facebook />}
            onClick={() => handleSocialLogin('facebook')}
            disabled={isLoading}
            sx={{
              flex: 1,
              borderColor: 'var(--color-border-light)',
              color: 'var(--color-text-primary)',
              py: 1.5,
              borderRadius: 2,
              textTransform: 'none',
              '&:hover': {
                backgroundColor: 'var(--color-background-light)',
                borderColor: 'var(--color-primary)',
              },
            }}
          >
            Facebook
          </Button>

          <Button
            variant="outlined"
            size="large"
            startIcon={<Apple />}
            onClick={() => handleSocialLogin('apple')}
            disabled={isLoading}
            sx={{
              flex: 1,
              borderColor: 'var(--color-border-light)',
              color: 'var(--color-text-primary)',
              py: 1.5,
              borderRadius: 2,
              textTransform: 'none',
              '&:hover': {
                backgroundColor: 'var(--color-background-light)',
                borderColor: 'var(--color-primary)',
              },
            }}
          >
            Apple
          </Button>
        </Stack>
      </Stack>

      {/* Sign Up Link */}
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Typography variant="body2" color="text.secondary">
          Don't have an account?{' '}
          <Link
            component="button"
            type="button"
            variant="body2"
            onClick={onSwitchToRegister}
            disabled={isLoading}
            sx={{
              color: 'var(--color-primary)',
              fontWeight: 600,
              textDecoration: 'none',
              '&:hover': {
                textDecoration: 'underline',
              },
            }}
          >
            Sign up
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default LoginForm;
