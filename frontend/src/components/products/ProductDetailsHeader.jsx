import { Box, Typography, IconButton } from '@mui/material';
import { Close } from '@mui/icons-material';
import { PRODUCTS_TEXT } from '@/constants/products.text';

const SX = {
  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  p: 2, borderBottom: '1px solid var(--color-border-light)',
};

const ProductDetailsHeader = ({ onClose }) => (
  <Box sx={SX}>
    <Typography variant="h6" sx={{ fontWeight: 600 }}>{PRODUCTS_TEXT.details}</Typography>
    <IconButton onClick={onClose}><Close /></IconButton>
  </Box>
);

export default ProductDetailsHeader;
