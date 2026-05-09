import { isValidEmail, isStrongPassword, passwordsMatch } from './validators';
import { AUTH_TEXT } from '@/constants/auth.text';

const E = AUTH_TEXT.errors;

export const validateLogin = ({ email, password }) => {
  const errors = {};
  if (!email.trim()) errors.email = E.emailRequired;
  else if (!isValidEmail(email)) errors.email = E.emailInvalid;
  if (!password) errors.password = E.passwordRequired;
  return errors;
};

export const validateRegister = (data) => {
  const errors = {};
  if (!data.firstName.trim()) errors.firstName = E.firstNameRequired;
  if (!data.lastName.trim()) errors.lastName = E.lastNameRequired;
  if (!data.email.trim()) errors.email = E.emailRequired;
  else if (!isValidEmail(data.email)) errors.email = E.emailInvalid;
  if (!data.password) errors.password = E.passwordRequired;
  else if (!isStrongPassword(data.password)) errors.password = E.passwordWeak;
  if (!data.confirmPassword) errors.confirmPassword = E.confirmRequired;
  else if (!passwordsMatch(data.password, data.confirmPassword))
    errors.confirmPassword = E.confirmMismatch;
  if (!data.agreeToTerms) errors.agreeToTerms = E.termsRequired;
  return errors;
};

export const validateForgot = (email) => {
  if (!email.trim()) return E.emailRequired;
  if (!isValidEmail(email)) return E.emailInvalid;
  return '';
};

export const hasErrors = (errors) => Object.keys(errors).length > 0;
