import { Box, Stack } from '@mui/material';
import { useMainContext } from '@/store/MainContext';
import authService from '@/api/auth.service';
import { useFormState } from '@/hooks/useFormState';
import { useAsyncAction } from '@/hooks/useAsyncAction';
import { validateLogin, hasErrors } from '@/lib/auth-validation';
import { AUTH_TEXT } from '@/constants/auth.text';
import { AUTH_INITIAL } from '@/constants/auth.options';
import FormHeader from '@/atoms/FormHeader';
import ErrorAlert from '@/atoms/ErrorAlert';
import LoginFields from './LoginFields';
import RememberRow from './RememberRow';
import SubmitFormButton from './SubmitFormButton';
import SocialDivider from './SocialDivider';
import SocialButtons from './SocialButtons';
import SwitchModePrompt from './SwitchModePrompt';

const T = AUTH_TEXT.login;

const LoginForm = ({ onSwitchToRegister, onForgotPassword, onClose }) => {
  const { setUser } = useMainContext();
  const form = useFormState(AUTH_INITIAL.login);

  const submit = useAsyncAction(
    async () => {
      const errs = validateLogin(form.data);
      if (hasErrors(errs)) {
        form.setErrors(errs);
        throw new Error('validation');
      }
      const result = await authService.login(form.data.email, form.data.password);
      setUser(result.user);
      onClose?.();
    },
    { onError: (e) => e.message !== 'validation' && form.setGeneralError(e.message) }
  );

  const social = useAsyncAction(
    async () => {
      throw new Error(AUTH_TEXT.errors.socialFailed('this provider'));
    },
    { onError: (e) => form.setGeneralError(e.message) }
  );

  const onSubmit = (e) => {
    e.preventDefault();
    submit.run();
  };

  return (
    <Box sx={{ width: '100%', maxWidth: 400, mx: 'auto' }}>
      <FormHeader title={T.title} subtitle={T.subtitle} />
      <ErrorAlert>{form.generalError}</ErrorAlert>
      <Box component="form" onSubmit={onSubmit}>
        <Stack spacing={3}>
          <LoginFields data={form.data} errors={form.errors} onChange={form.setField} disabled={submit.isLoading} />
          <RememberRow
            checked={form.data.rememberMe}
            onChange={(v) => form.setField('rememberMe', v)}
            onForgot={onForgotPassword}
            disabled={submit.isLoading}
          />
          <SubmitFormButton isLoading={submit.isLoading} idleLabel={T.submit} busyLabel={T.submitting} />
        </Stack>
      </Box>
      <SocialDivider />
      <SocialButtons onSocial={social.run} disabled={submit.isLoading || social.isLoading} />
      <SwitchModePrompt
        prompt={T.noAccountPrompt}
        action={T.switchToRegister}
        onClick={onSwitchToRegister}
        disabled={submit.isLoading}
      />
    </Box>
  );
};

export default LoginForm;
