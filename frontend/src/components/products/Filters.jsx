import { useEffect, useMemo, useState } from 'react';
import { Box, Divider } from '@mui/material';
import { useMainContext } from '@/store/MainContext';
import { computePriceRange, filtersAreActive } from '@/lib/product.calc';
import FiltersHeader from './FiltersHeader';
import CategoriesFilter from './CategoriesFilter';
import PriceRangeFilter from './PriceRangeFilter';
import RatingFilter from './RatingFilter';
import AvailabilityFilter from './AvailabilityFilter';
import PopularTags from './PopularTags';

const Filters = ({ onCategoryFilter }) => {
  const { products, categories, filters, setFilters } = useMainContext();
  const range = useMemo(() => computePriceRange(products), [products]);
  const [localPrice, setLocalPrice] = useState([range.min, range.max]);

  useEffect(() => {
    setLocalPrice([filters.minPrice ?? range.min, filters.maxPrice ?? range.max]);
  }, [range.min, range.max, filters.minPrice, filters.maxPrice]);

  const onCategory = (category) => {
    const next = filters.category === category ? 'all' : category;
    setFilters({ ...filters, category: next });
    onCategoryFilter?.(next === 'all' ? 'Home' : next);
  };

  const onRating = (rating) =>
    setFilters({ ...filters, minRating: filters.minRating === rating ? 0 : rating });

  const clearAll = () =>
    setFilters({ category: 'all', minPrice: range.min, maxPrice: range.max, minRating: 0, inStock: false });

  return (
    <Box sx={{ width: '100%', maxWidth: 300 }}>
      <FiltersHeader active={filtersAreActive(filters, range)} onClear={clearAll} />
      <CategoriesFilter categories={categories} value={filters.category} onChange={onCategory} />
      <Divider sx={{ my: 2 }} />
      <PriceRangeFilter
        range={range}
        value={localPrice}
        onChange={(_e, v) => setLocalPrice(v)}
        onCommit={(_e, v) => setFilters({ ...filters, minPrice: v[0], maxPrice: v[1] })}
      />
      <Divider sx={{ my: 2 }} />
      <RatingFilter products={products} value={filters.minRating} onChange={onRating} />
      <Divider sx={{ my: 2 }} />
      <AvailabilityFilter products={products} checked={filters.inStock} onChange={(v) => setFilters({ ...filters, inStock: v })} />
      <Divider sx={{ my: 2 }} />
      <PopularTags />
    </Box>
  );
};

export default Filters;
