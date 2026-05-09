import { Box } from '@mui/material';

const CENTER_SX = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '60vh',
  gap: 2,
};

const CenteredScreen = ({ children }) => <Box sx={CENTER_SX}>{children}</Box>;

export default CenteredScreen;
