import { Accordion, AccordionSummary, AccordionDetails, Stack, Typography, Chip } from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import { PRODUCTS_TEXT } from '@/constants/products.text';

const CHIP_SX = { justifyContent: 'flex-start' };

const CategoryRow = ({ label, active, onClick }) => (
  <Chip
    label={label}
    onClick={onClick}
    color={active ? 'primary' : 'default'}
    variant={active ? 'filled' : 'outlined'}
    sx={CHIP_SX}
  />
);

const toList = (categories) =>
  Array.isArray(categories) ? categories : Object.values(categories || {});

const CategoriesFilter = ({ categories, value, onChange }) => (
  <Accordion defaultExpanded>
    <AccordionSummary expandIcon={<ExpandMore />}>
      <Typography variant="subtitle1" sx={{ color: 'black' }} fontWeight={600}>
        {PRODUCTS_TEXT.categories}
      </Typography>
    </AccordionSummary>
    <AccordionDetails>
      <Stack spacing={1}>
        <CategoryRow label={PRODUCTS_TEXT.allProducts} active={value === 'all'} onClick={() => onChange('all')} />
        {toList(categories).map((cat) => {
          const name = cat?.name ?? cat;
          return <CategoryRow key={name} label={name} active={value === name} onClick={() => onChange(name)} />;
        })}
      </Stack>
    </AccordionDetails>
  </Accordion>
);

export default CategoriesFilter;
