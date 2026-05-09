import { Accordion, AccordionSummary, AccordionDetails, Stack, Box, Typography, Rating } from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import { PRODUCTS_TEXT } from '@/constants/products.text';

const ROW_SX = (active) => ({
  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  p: 1, borderRadius: 1, cursor: 'pointer',
  backgroundColor: active ? 'var(--color-secondary)' : 'transparent',
  '&:hover': { backgroundColor: 'var(--color-neutral-100)' },
  transition: 'background-color 0.2s ease',
});

const RatingRow = ({ rating, count, active, onClick }) => (
  <Box onClick={onClick} sx={ROW_SX(active)}>
    <Stack direction="row" alignItems="center" spacing={1}>
      <Rating value={rating} readOnly size="small" />
      <Typography variant="body2">{PRODUCTS_TEXT.ratingUp}</Typography>
    </Stack>
    <Typography variant="body2" color="text.secondary">({count})</Typography>
  </Box>
);

const RatingFilter = ({ products, value, onChange }) => (
  <Accordion defaultExpanded>
    <AccordionSummary expandIcon={<ExpandMore />}>
      <Typography variant="subtitle1" fontWeight={600}>{PRODUCTS_TEXT.minRating}</Typography>
    </AccordionSummary>
    <AccordionDetails>
      <Stack spacing={1}>
        {[4, 3, 2, 1].map((rating) => (
          <RatingRow
            key={rating}
            rating={rating}
            count={products.filter((p) => p.rating >= rating).length}
            active={value === rating}
            onClick={() => onChange(rating)}
          />
        ))}
      </Stack>
    </AccordionDetails>
  </Accordion>
);

export default RatingFilter;
