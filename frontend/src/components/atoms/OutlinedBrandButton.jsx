import { Button } from '@mui/material';

const OUTLINED_SX = {
  borderColor: 'var(--color-border-light)',
  py: 1.5,
  borderRadius: 2,
  textTransform: 'none',
  '&:hover': {
    backgroundColor: 'var(--color-background-light)',
    borderColor: 'var(--color-primary)',
  },
};

const OutlinedBrandButton = ({ children, sx, ...rest }) => (
  <Button variant="outlined" size="large" color="inherit" sx={{ ...OUTLINED_SX, ...sx }} {...rest}>
    {children}
  </Button>
);

export default OutlinedBrandButton;
