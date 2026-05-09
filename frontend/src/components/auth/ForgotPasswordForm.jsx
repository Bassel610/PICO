import { useState } from 'react';
import { Box, Stack, Button } from '@mui/material';
import { Email, ArrowBack } from '@mui/icons-material';
import authService from '@/api/auth.service';
import { useAsyncAction } from '@/hooks/useAsyncAction';
import { validateForgot } from '@/lib/auth-validation';
import { AUTH_TEXT } from '@/constants/auth.text';
import FormHeader from '@/atoms/FormHeader';
import ErrorAlert from '@/atoms/ErrorAlert';
import BrandTextField from '@/atoms/BrandTextField';
import SubmitFormButton from './SubmitFormButton';
import ForgotSuccess from './ForgotSuccess';
import SupportHelp from './SupportHelp';

const T = AUTH_TEXT.forgot;

const ForgotPasswordForm = ({ onSwitchToLogin }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const send = useAsyncAction(
    async () => {
      const err = validateForgot(email);
      if (err) {
        setError(err);
        throw new Error('validation');
      }
      const result = await authService.resetPassword(email.trim());
      setMessage(result.message);
    },
    { onError: (e) => e.message !== 'validation' && setError(e.message) }
  );

  const handleBack = () => {
    setMessage('');
    setError('');
    setEmail('');
    onSwitchToLogin();
  };

  if (message) {
    return <ForgotSuccess message={message} isLoading={send.isLoading} onResend={send.run} onBack={handleBack} />;
  }

  return (
    <Box sx={{ width: '100%', maxWidth: 400, mx: 'auto' }}>
      <FormHeader title={T.title} subtitle={T.subtitle} />
      <ErrorAlert>{error}</ErrorAlert>
      <Box component="form" onSubmit={(e) => { e.preventDefault(); send.run(); }}>
        <Stack spacing={3}>
          <BrandTextField
            label={AUTH_TEXT.fields.email}
            type="email"
            icon={Email}
            placeholder={AUTH_TEXT.fields.emailPlaceholder}
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }}
            error={!!error}
            disabled={send.isLoading}
          />
          <SubmitFormButton isLoading={send.isLoading} idleLabel={T.submit} busyLabel={T.submitting} />
          <Button
            variant="text"
            startIcon={<ArrowBack />}
            onClick={handleBack}
            disabled={send.isLoading}
            sx={{ color: 'var(--color-primary)', py: 1, fontWeight: 600, textTransform: 'none' }}
          >
            {T.backToLogin}
          </Button>
        </Stack>
      </Box>
      <SupportHelp />
    </Box>
  );
};

export default ForgotPasswordForm;
