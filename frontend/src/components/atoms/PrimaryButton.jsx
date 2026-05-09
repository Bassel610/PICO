import { Button } from '@mui/material';

const PRIMARY_SX = {
  backgroundColor: 'var(--color-primary)',
  color: 'white',
  py: 1.5,
  fontSize: '1rem',
  fontWeight: 600,
  borderRadius: 2,
  textTransform: 'none',
  '&:hover': { backgroundColor: 'var(--color-primary-dark)' },
  '&:disabled': { backgroundColor: 'var(--color-neutral-400)' },
};

const PrimaryButton = ({ children, sx, ...rest }) => (
  <Button variant="contained" size="large" sx={{ ...PRIMARY_SX, ...sx }} {...rest}>
    {children}
  </Button>
);

export default PrimaryButton;
