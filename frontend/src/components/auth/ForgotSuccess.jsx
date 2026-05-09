import { Box, Stack, Typography, Button } from '@mui/material';
import { CheckCircle, ArrowBack } from '@mui/icons-material';
import PrimaryButton from '@/atoms/PrimaryButton';
import ButtonSpinner from '@/atoms/ButtonSpinner';
import { AUTH_TEXT } from '@/constants/auth.text';

const T = AUTH_TEXT.forgot;
const ICON_SX = {
  fontSize: 80,
  color: 'var(--color-success)',
  mb: 3,
  animation: 'pulse 2s infinite',
  '@keyframes pulse': {
    '0%': { transform: 'scale(1)' },
    '50%': { transform: 'scale(1.05)' },
    '100%': { transform: 'scale(1)' },
  },
};
const BACK_SX = {
  borderColor: 'var(--color-primary)',
  color: 'var(--color-primary)',
  py: 1.5, fontSize: '1rem', fontWeight: 600, borderRadius: 2, textTransform: 'none',
  '&:hover': { backgroundColor: 'var(--color-secondary-light)' },
};

const ForgotSuccess = ({ message, isLoading, onResend, onBack }) => (
  <Box sx={{ width: '100%', maxWidth: 400, mx: 'auto', textAlign: 'center' }}>
    <CheckCircle sx={ICON_SX} />
    <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>{T.successTitle}</Typography>
    <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>{message}</Typography>
    <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>{T.successHint}</Typography>
    <Stack spacing={2}>
      <PrimaryButton onClick={onResend} disabled={isLoading}>
        {isLoading ? <ButtonSpinner label={T.resending} /> : T.resend}
      </PrimaryButton>
      <Button variant="outlined" startIcon={<ArrowBack />} onClick={onBack} sx={BACK_SX}>
        {T.backToLogin}
      </Button>
    </Stack>
  </Box>
);

export default ForgotSuccess;
