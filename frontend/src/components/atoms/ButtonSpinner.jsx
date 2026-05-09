import { CircularProgress, Stack } from '@mui/material';

const ButtonSpinner = ({ label }) => (
  <Stack direction="row" alignItems="center" spacing={1}>
    <CircularProgress size={20} color="inherit" />
    <span>{label}</span>
  </Stack>
);

export default ButtonSpinner;
