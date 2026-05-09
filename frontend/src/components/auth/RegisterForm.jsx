import { Box, Stack } from '@mui/material';
import { useMainContext } from '@/store/MainContext';
import authService from '@/api/auth.service';
import { useFormState } from '@/hooks/useFormState';
import { useAsyncAction } from '@/hooks/useAsyncAction';
import { validateRegister, hasErrors } from '@/lib/auth-validation';
import { AUTH_TEXT } from '@/constants/auth.text';
import { AUTH_INITIAL } from '@/constants/auth.options';
import FormHeader from '@/atoms/FormHeader';
import ErrorAlert from '@/atoms/ErrorAlert';
import RegisterFields from './RegisterFields';
import TermsCheckbox from './TermsCheckbox';
import NewsletterCheckbox from './NewsletterCheckbox';
import SubmitFormButton from './SubmitFormButton';
import SwitchModePrompt from './SwitchModePrompt';

const T = AUTH_TEXT.register;

const buildPayload = (data) => ({
  firstName: data.firstName.trim(),
  lastName: data.lastName.trim(),
  email: data.email.trim(),
  phone: data.phone.trim(),
  password: data.password,
  preferences: { newsletter: data.subscribeNewsletter, notifications: true, theme: 'light' },
});

const RegisterForm = ({ onSwitchToLogin, onClose }) => {
  const { setUser } = useMainContext();
  const form = useFormState(AUTH_INITIAL.register);

  const submit = useAsyncAction(
    async () => {
      const errs = validateRegister(form.data);
      if (hasErrors(errs)) {
        form.setErrors(errs);
        throw new Error('validation');
      }
      const result = await authService.register(buildPayload(form.data));
      setUser(result.user);
      onClose?.();
    },
    { onError: (e) => e.message !== 'validation' && form.setGeneralError(e.message) }
  );

  const onSubmit = (e) => {
    e.preventDefault();
    submit.run();
  };

  return (
    <Box sx={{ width: '100%', maxWidth: 500, mx: 'auto' }}>
      <FormHeader title={T.title} subtitle={T.subtitle} />
      <ErrorAlert>{form.generalError}</ErrorAlert>
      <Box component="form" onSubmit={onSubmit}>
        <Stack spacing={3}>
          <RegisterFields data={form.data} errors={form.errors} onChange={form.setField} disabled={submit.isLoading} />
          <Stack spacing={1}>
            <TermsCheckbox
              checked={form.data.agreeToTerms}
              onChange={(v) => form.setField('agreeToTerms', v)}
              disabled={submit.isLoading}
              error={form.errors.agreeToTerms}
            />
            <NewsletterCheckbox
              checked={form.data.subscribeNewsletter}
              onChange={(v) => form.setField('subscribeNewsletter', v)}
              disabled={submit.isLoading}
            />
          </Stack>
          <SubmitFormButton isLoading={submit.isLoading} idleLabel={T.submit} busyLabel={T.submitting} />
        </Stack>
      </Box>
      <SwitchModePrompt
        prompt={T.haveAccountPrompt}
        action={T.switchToLogin}
        onClick={onSwitchToLogin}
        disabled={submit.isLoading}
      />
    </Box>
  );
};

export default RegisterForm;
