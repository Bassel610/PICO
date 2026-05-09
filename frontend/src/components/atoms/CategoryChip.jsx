import { Chip } from '@mui/material';

const SX = {
  backgroundColor: 'var(--color-secondary)',
  color: 'var(--color-primary)',
  fontWeight: 500,
  fontSize: '0.7rem',
};

const CategoryChip = ({ label, sx }) => (
  <Chip label={label} size="small" sx={{ ...SX, ...sx }} />
);

export default CategoryChip;
