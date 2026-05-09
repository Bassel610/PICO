import { Stack, Typography, Button } from '@mui/material';
import { FilterList, Clear } from '@mui/icons-material';
import { PRODUCTS_TEXT } from '@/constants/products.text';

const FiltersHeader = ({ active, onClear }) => (
  <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
    <Stack direction="row" alignItems="center" spacing={1}>
      <FilterList color="primary" />
      <Typography variant="h6" fontWeight={600}>{PRODUCTS_TEXT.filters}</Typography>
    </Stack>
    {active && (
      <Button size="small" startIcon={<Clear />} onClick={onClear} sx={{ textTransform: 'none' }}>
        {PRODUCTS_TEXT.clearAll}
      </Button>
    )}
  </Stack>
);

export default FiltersHeader;
