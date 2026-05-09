import { Box, FormControlLabel, Typography } from '@mui/material';
import BrandSwitch from '@/atoms/BrandSwitch';

const LABEL_SX = { display: 'flex', alignItems: 'center', gap: 1 };

const PreferenceRow = ({ icon: Icon, title, body, checked, onChange, disabled }) => (
  <FormControlLabel
    control={<BrandSwitch checked={checked} onChange={(e) => onChange(e.target.checked)} disabled={disabled} />}
    label={
      <Box sx={LABEL_SX}>
        <Icon color="action" />
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>{title}</Typography>
          <Typography variant="caption" color="text.secondary">{body}</Typography>
        </Box>
      </Box>
    }
  />
);

export default PreferenceRow;
