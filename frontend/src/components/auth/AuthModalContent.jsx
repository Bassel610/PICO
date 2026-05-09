import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import ForgotPasswordForm from './ForgotPasswordForm';

const AuthModalContent = ({ mode, onSwitch, onClose }) => {
  if (mode === 'register') {
    return <RegisterForm onSwitchToLogin={() => onSwitch('login')} onClose={onClose} />;
  }
  if (mode === 'forgot-password') {
    return <ForgotPasswordForm onSwitchToLogin={() => onSwitch('login')} />;
  }
  return (
    <LoginForm
      onSwitchToRegister={() => onSwitch('register')}
      onForgotPassword={() => onSwitch('forgot-password')}
      onClose={onClose}
    />
  );
};

export default AuthModalContent;
