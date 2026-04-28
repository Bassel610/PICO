import {
  Box,
  Typography,
  Slider,
  FormControlLabel,
  Checkbox,
  Divider,
  Button,
  Stack,
  Chip,
  Rating,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import { ExpandMore, FilterList, Clear } from '@mui/icons-material';
import { useMainContext } from '@/store/MainContext';
import { useMemo, useState, useEffect } from 'react';

const Filters = ({ onClose, onCategoryFilter }) => {
  const { products, categories, filters, setFilters } = useMainContext();
  
  // Calculate price range from products
  const priceRange = useMemo(() => {
    if (!products || products.length === 0) {
      return { min: 0, max: 100 };
    }

    return products.reduce(
      (range, product) => ({
        min: Math.min(range.min, product.price),
        max: Math.max(range.max, product.price),
      }),
      { min: Infinity, max: 0 }
    );
  }, [products]);

  const [localPrice, setLocalPrice] = useState([priceRange.min, priceRange.max]);

  useEffect(() => {
    setLocalPrice([
      filters.minPrice ?? priceRange.min,
      filters.maxPrice ?? priceRange.max,
    ]);
  }, [priceRange.min, priceRange.max]);

  const handlePriceChange = (_e, newValue) => setLocalPrice(newValue);

  const handlePriceCommit = (_e, newValue) => {
    setFilters({ ...filters, minPrice: newValue[0], maxPrice: newValue[1] });
  };

  const handleCategoryChange = (category) => {
    const newCategory = filters.category === category ? 'all' : category;
    setFilters({
      ...filters,
      category: newCategory,
    });

    // Navigate to the selected category page
    if (onCategoryFilter) {
      onCategoryFilter(newCategory === 'all' ? 'Home' : newCategory);
    }
  };

  const handleRatingChange = (rating) => {
    setFilters({
      ...filters,
      minRating: filters.minRating === rating ? 0 : rating,
    });
  };

  const handleInStockChange = (event) => {
    setFilters({
      ...filters,
      inStock: event.target.checked,
    });
  };

  const clearAllFilters = () => {
    setFilters({
      category: 'all',
      minPrice: priceRange.min,
      maxPrice: priceRange.max,
      minRating: 0,
      inStock: false,
    });
  };

  const hasActiveFilters = 
    filters.category !== 'all' ||
    filters.minPrice > priceRange.min ||
    filters.maxPrice < priceRange.max ||
    filters.minRating > 0 ||
    filters.inStock;

  return (
    <Box sx={{ width: '100%', maxWidth: 300 }}>
      {/* Header */}
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Stack direction="row" alignItems="center" spacing={1}>
          <FilterList color="primary" />
          <Typography variant="h6" fontWeight={600}>
            Filters
          </Typography>
        </Stack>
        {hasActiveFilters && (
          <Button
            size="small"
            startIcon={<Clear />}
            onClick={clearAllFilters}
            sx={{ textTransform: 'none' }}
          >
            Clear All
          </Button>
        )}
      </Stack>

      {/* Categories Filter */}
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="subtitle1" sx={{color : 'black'}} fontWeight={600}>
            Categories
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Stack spacing={1}>
            <Chip
              label="All Products"
              onClick={() => handleCategoryChange('all')}
              color={filters.category === 'all' ? 'primary' : 'default'}
              variant={filters.category === 'all' ? 'filled' : 'outlined'}
              sx={{ justifyContent: 'flex-start'}}
            />
            {(Array.isArray(categories) ? categories : Object.values(categories)).map((cat) => {
              const name = cat?.name ?? cat;
              return (
                <Chip
                  key={name}
                  label={name}
                  onClick={() => handleCategoryChange(name)}
                  color={filters.category === name ? 'primary' : 'default'}
                  variant={filters.category === name ? 'filled' : 'outlined'}
                  sx={{ justifyContent: 'flex-start' }}
                />
              );
            })}
          </Stack>
        </AccordionDetails>
      </Accordion>

      <Divider sx={{ my: 2 }} />

      {/* Price Range Filter */}
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="subtitle1" fontWeight={600}>
            Price Range
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Box sx={{ px: 1 }}>
            <Slider
              value={localPrice}
              onChange={handlePriceChange}
              onChangeCommitted={handlePriceCommit}
              valueLabelDisplay="auto"
              min={priceRange.min}
              max={priceRange.max}
              step={0.5}
              marks={[
                { value: priceRange.min, label: `$${priceRange.min}` },
                { value: priceRange.max, label: `$${priceRange.max}` },
              ]}
              sx={{
                '& .MuiSlider-thumb': {
                  backgroundColor: 'var(--color-primary)',
                },
                '& .MuiSlider-track': {
                  backgroundColor: 'var(--color-primary)',
                },
                '& .MuiSlider-rail': {
                  backgroundColor: 'var(--color-neutral-300)',
                },
              }}
            />
            <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
              <Typography variant="body2" color="text.secondary">
                ${localPrice[0]}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ${localPrice[1]}
              </Typography>
            </Stack>
          </Box>
        </AccordionDetails>
      </Accordion>

      <Divider sx={{ my: 2 }} />

      {/* Rating Filter */}
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="subtitle1" fontWeight={600}>
            Minimum Rating
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Stack spacing={1}>
            {[4, 3, 2, 1].map((rating) => {
              const count = products.filter(p => p.rating >= rating).length;
              return (
                <Box
                  key={rating}
                  onClick={() => handleRatingChange(rating)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    p: 1,
                    borderRadius: 1,
                    cursor: 'pointer',
                    backgroundColor: filters.minRating === rating ? 'var(--color-secondary)' : 'transparent',
                    '&:hover': {
                      backgroundColor: 'var(--color-neutral-100)',
                    },
                    transition: 'background-color 0.2s ease',
                  }}
                >
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Rating value={rating} readOnly size="small" />
                    <Typography variant="body2">& up</Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    ({count})
                  </Typography>
                </Box>
              );
            })}
          </Stack>
        </AccordionDetails>
      </Accordion>

      <Divider sx={{ my: 2 }} />

      {/* Availability Filter */}
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography variant="subtitle1" fontWeight={600}>
            Availability
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <FormControlLabel
            control={
              <Checkbox
                checked={filters.inStock}
                onChange={handleInStockChange}
                sx={{
                  color: 'var(--color-primary)',
                  '&.Mui-checked': {
                    color: 'var(--color-primary)',
                  },
                }}
              />
            }
            label={
              <Stack direction="row" justifyContent="space-between" sx={{ width: '100%' }}>
                <Typography variant="body2">In Stock Only</Typography>
                <Typography variant="body2" color="text.secondary">
                  ({products.filter(p => p.inStock).length})
                </Typography>
              </Stack>
            }
            sx={{ width: '100%', m: 0 }}
          />
        </AccordionDetails>
      </Accordion>

      {/* Popular Tags */}
      <Divider sx={{ my: 2 }} />
      <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
        Popular Tags
      </Typography>
      <Stack direction="row" flexWrap="wrap" gap={1}>
        {['organic', 'fresh', 'local', 'premium', 'seasonal', 'healthy'].map((tag) => (
          <Chip
            key={tag}
            label={tag}
            size="small"
            variant="outlined"
            onClick={() => {
              // Handle tag filter
              console.log('Filter by tag:', tag);
            }}
            sx={{
              textTransform: 'capitalize',
              '&:hover': {
                backgroundColor: 'var(--color-secondary)',
                borderColor: 'var(--color-primary)',
              },
            }}
          />
        ))}
      </Stack>
    </Box>
  );
};

export default Filters;
