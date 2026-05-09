import { Box, Typography } from '@mui/material';
import BrandLink from '@/atoms/BrandLink';
import { AUTH_TEXT } from '@/constants/auth.text';

const WRAP_SX = {
  textAlign: 'center', mt: 4, p: 3,
  backgroundColor: 'var(--color-background-light)', borderRadius: 2,
};

const SupportHelp = () => (
  <Box sx={WRAP_SX}>
    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
      <strong>{AUTH_TEXT.forgot.helpTitle}</strong>
    </Typography>
    <Typography variant="body2" color="text.secondary">
      {AUTH_TEXT.forgot.helpPrefix}
      <BrandLink href={`mailto:${AUTH_TEXT.forgot.supportEmail}`} sx={{ fontWeight: 400 }}>
        {AUTH_TEXT.forgot.supportEmail}
      </BrandLink>
    </Typography>
  </Box>
);

export default SupportHelp;
