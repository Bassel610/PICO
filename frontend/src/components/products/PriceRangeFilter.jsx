import { Accordion, AccordionSummary, AccordionDetails, Box, Slider, Stack, Typography } from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import { PRODUCTS_TEXT } from '@/constants/products.text';

const SLIDER_SX = {
  '& .MuiSlider-thumb': { backgroundColor: 'var(--color-primary)' },
  '& .MuiSlider-track': { backgroundColor: 'var(--color-primary)' },
  '& .MuiSlider-rail': { backgroundColor: 'var(--color-neutral-300)' },
};

const PriceRangeFilter = ({ range, value, onChange, onCommit }) => (
  <Accordion defaultExpanded>
    <AccordionSummary expandIcon={<ExpandMore />}>
      <Typography variant="subtitle1" fontWeight={600}>{PRODUCTS_TEXT.priceRange}</Typography>
    </AccordionSummary>
    <AccordionDetails>
      <Box sx={{ px: 1 }}>
        <Slider
          value={value}
          onChange={onChange}
          onChangeCommitted={onCommit}
          valueLabelDisplay="auto"
          min={range.min}
          max={range.max}
          step={0.5}
          marks={[
            { value: range.min, label: `$${range.min}` },
            { value: range.max, label: `$${range.max}` },
          ]}
          sx={SLIDER_SX}
        />
        <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
          <Typography variant="body2" color="text.secondary">${value[0]}</Typography>
          <Typography variant="body2" color="text.secondary">${value[1]}</Typography>
        </Stack>
      </Box>
    </AccordionDetails>
  </Accordion>
);

export default PriceRangeFilter;
