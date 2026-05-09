import { Accordion, AccordionSummary, AccordionDetails, FormControlLabel, Stack, Typography } from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import BrandCheckbox from '@/atoms/BrandCheckbox';
import { isInStock } from '@/lib/product.calc';
import { PRODUCTS_TEXT } from '@/constants/products.text';

const Label = ({ count }) => (
  <Stack direction="row" justifyContent="space-between" sx={{ width: '100%' }}>
    <Typography variant="body2">{PRODUCTS_TEXT.inStockOnly}</Typography>
    <Typography variant="body2" color="text.secondary">({count})</Typography>
  </Stack>
);

const AvailabilityFilter = ({ products, checked, onChange }) => (
  <Accordion defaultExpanded>
    <AccordionSummary expandIcon={<ExpandMore />}>
      <Typography variant="subtitle1" fontWeight={600}>{PRODUCTS_TEXT.availability}</Typography>
    </AccordionSummary>
    <AccordionDetails>
      <FormControlLabel
        control={<BrandCheckbox checked={checked} onChange={(e) => onChange(e.target.checked)} />}
        label={<Label count={products.filter(isInStock).length} />}
        sx={{ width: '100%', m: 0 }}
      />
    </AccordionDetails>
  </Accordion>
);

export default AvailabilityFilter;
