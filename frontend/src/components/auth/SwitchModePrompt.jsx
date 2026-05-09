import { Box, Typography } from '@mui/material';
import BrandLink from '@/atoms/BrandLink';

const SwitchModePrompt = ({ prompt, action, onClick, disabled }) => (
  <Box sx={{ textAlign: 'center', mt: 4 }}>
    <Typography variant="body2" color="text.secondary">
      {prompt}
      <BrandLink component="button" type="button" variant="body2" onClick={onClick} disabled={disabled}>
        {action}
      </BrandLink>
    </Typography>
  </Box>
);

export default SwitchModePrompt;
