import { Box, Divider, Typography } from '@mui/material';
import { AUTH_TEXT } from '@/constants/auth.text';

const SocialDivider = () => (
  <Box sx={{ my: 3 }}>
    <Divider>
      <Typography variant="body2" color="text.secondary">
        {AUTH_TEXT.login.socialDivider}
      </Typography>
    </Divider>
  </Box>
);

export default SocialDivider;
