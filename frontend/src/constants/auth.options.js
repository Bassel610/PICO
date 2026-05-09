import { Google, Facebook, Apple } from '@mui/icons-material';
import { AUTH_TEXT } from './auth.text';

export const SOCIAL_PROVIDERS = [
  { id: 'google', label: AUTH_TEXT.login.google, Icon: Google, full: true },
  { id: 'facebook', label: AUTH_TEXT.login.facebook, Icon: Facebook, full: false },
  { id: 'apple', label: AUTH_TEXT.login.apple, Icon: Apple, full: false },
];

export const AUTH_INITIAL = {
  login: { email: '', password: '', rememberMe: false },
  register: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
    subscribeNewsletter: true,
  },
};

export const AUTH_CACHE_KEY = 'picoUser';
