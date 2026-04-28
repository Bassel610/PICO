import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  ToggleButton,
  ToggleButtonGroup,
  Chip,
  Stack,
  Pagination,
  Skeleton,
  Alert,
  Drawer,
  IconButton,
  useTheme,
  useMediaQuery,
  Fab,
} from '@mui/material';
import {
  Search,
  GridView,
  ViewList,
  FilterList,
  Sort,
  Close,
} from '@mui/icons-material';
import { useMainContext } from '@/store/MainContext';
import ProductCard from '@/features/products/ProductCard';
import SectionHeader from '@/components/SectionHeader';
import Filters from '@/features/products/Filters';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'all';
  const onCategoryFilter = (cat) => {
    if (cat === 'all') setSearchParams({});
    else setSearchParams({ category: cat });
  };
  const {
    products,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    loading,
    loadAllProducts,
    loadProductsByCategory,
    searchProductsAPI,
  } = useMainContext();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Local state
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery || '');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const itemsPerPage = 12;

  // Load products when category changes
  useEffect(() => {
    if (category === 'all') {
      loadAllProducts();
    } else if (category && category !== 'all') {
      loadProductsByCategory(category);
    }
  }, [category, loadProductsByCategory, loadAllProducts]);

  // Update search query with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearchQuery.trim().length >= 2) {
        searchProductsAPI(localSearchQuery);
        setCurrentPage(1); // Only reset page when actually searching
      } else if (localSearchQuery.trim().length === 0) {
        setSearchQuery('');
        if (category === 'all') {
          loadAllProducts();
        } else if (category && category !== 'all') {
          loadProductsByCategory(category);
        }
        // Don't reset page when clearing search - let user stay on current page
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [localSearchQuery, setSearchQuery, searchProductsAPI, loadProductsByCategory, category]);

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...products];

    // Filter by category
    if (category !== 'all') {
      filtered = filtered.filter(product => product.category === category);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Apply additional filters
    if (filters.minPrice !== undefined && filters.minPrice > 0) {
      filtered = filtered.filter(product => product.price >= filters.minPrice);
    }

    if (filters.maxPrice !== undefined && filters.maxPrice < 1000) {
      filtered = filtered.filter(product => product.price <= filters.maxPrice);
    }

    if (filters.minRating !== undefined && filters.minRating > 0) {
      filtered = filtered.filter(product => product.rating >= filters.minRating);
    }

    if (filters.inStock) {
      filtered = filtered.filter(product => product.inStock);
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        filtered.sort((a, b) => b.id - a.id);
        break;
    }

    return filtered;
  }, [products, category, searchQuery, filters, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedProducts.length / itemsPerPage);
  const paginatedProducts = filteredAndSortedProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );



  const handleSortChange = (event) => {
    setSortBy(event.target.value);
    setCurrentPage(1);
  };

  const handleViewModeChange = (event, newViewMode) => {
    if (newViewMode !== null) {
      setViewMode(newViewMode);
    }
  };

  const handlePageChange = (event, page) => {
    if (page !== currentPage) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const clearFilters = () => {
    setFilters({
      category: 'all',
      minPrice: 0,
      maxPrice: 100,
      minRating: 0,
      inStock: false,
    });
    setLocalSearchQuery('');
    setCurrentPage(1);
  };

  const getCategoryTitle = () => {
    if (category === 'all') return 'All Products';
    return category;
  };

  const getCategoryDescription = () => {
    switch (category) {
      case 'Fruits':
        return 'Fresh, juicy fruits packed with vitamins and natural sweetness';
      case 'Veggies':
        return 'Crisp vegetables rich in nutrients and perfect for healthy meals';
      case 'Herbs':
        return 'Aromatic herbs to enhance your culinary creations';
      case 'Honey':
        return 'Pure, natural honey straight from local beekeepers';
      case 'Gift':
        return 'Curated gift sets perfect for any special occasion';
      default:
        return 'Discover our complete selection of fresh, organic produce and artisanal products';
    }
  };

  return (
    <Box sx={{ py: { xs: 2, md: 4 }, minHeight: '100vh' }}>
      <Container maxWidth="xl">
        {/* Page Header */}
        <SectionHeader
          title={getCategoryTitle()}
          description={getCategoryDescription()}
          subtitle={category !== 'all' ? 'Shop by Category' : 'Our Products'}
        />

        <Grid  container spacing={3}>
          {/* Filters Sidebar - Desktop */}
          {!isMobile && (
            <Grid item md={3}>
              <Box sx={{ position: 'sticky', top: 100 }}>
                <Filters onCategoryFilter={onCategoryFilter} />
              </Box>
            </Grid>
          )}

          {/* Main Content */}
          <Grid
            item
            xs={12}
            md={9}
            p={2}
            sx={{
              pl: '8px !important',
            }}
          >            {/* Search and Controls */}
            <Box sx={{ mb: 4 }}>
              <Grid container spacing={3} alignItems="center">
                {/* Search Bar */}
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    placeholder="Search products..."
                    value={localSearchQuery}
                    onChange={(e) => setLocalSearchQuery(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Search color="action" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'var(--color-primary)',
                        },
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'var(--color-primary)',
                          borderWidth: '1px',
                          borderRadius : "12px"
                        },
                      },
                    }}
                  />
                </Grid>

                {/* Sort Dropdown */}
                <Grid item xs={12} sm={6} md={3}>
                  <FormControl fullWidth>
                    <InputLabel>Sort by</InputLabel>
                    <Select
                      value={sortBy}
                      label="Sort by"
                      onChange={handleSortChange}
                      startAdornment={<Sort sx={{ mr: 1, color: 'action.active' }} />}
                    >
                      <MenuItem value="newest">Newest First</MenuItem>
                      <MenuItem value="price-low">Price: Low to High</MenuItem>
                      <MenuItem value="price-high">Price: High to Low</MenuItem>
                      <MenuItem value="rating">Highest Rated</MenuItem>
                      <MenuItem value="name">Name: A to Z</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                {/* View Mode Toggle */}
                <Grid item xs={12} sm={6} md={3}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                {!isMobile &&
                <>
                    <ToggleButtonGroup
                      value={viewMode}
                      exclusive
                      onChange={handleViewModeChange}
                      size="small"
                    >
                      <ToggleButton value="grid" aria-label="grid view">
                        <GridView />
                      </ToggleButton>
                      <ToggleButton value="list" aria-label="list view">
                        <ViewList />
                      </ToggleButton>
                    </ToggleButtonGroup>

              </>
                }
                    <Typography variant="body2" color="text.secondary">
                      {filteredAndSortedProducts.length} products
                    </Typography>
                  </Stack>
                </Grid>
              </Grid>

              {/* Active Filters */}
              {(searchQuery || filters.minPrice > 0 || filters.maxPrice < 100 || filters.minRating > 0 || filters.inStock) && (
                <Box sx={{ mt: 2 }}>
                  <Stack direction="row" spacing={1} flexWrap="wrap" alignItems="center">
                    <Typography variant="body2" color="text.secondary">
                      Active filters:
                    </Typography>
                    {searchQuery && (
                      <Chip
                        label={`Search: "${searchQuery}"`}
                        onDelete={() => setLocalSearchQuery('')}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    )}
                    {filters.minPrice > 0 && (
                      <Chip
                        label={`Min Price: $${filters.minPrice}`}
                        onDelete={() => setFilters({ ...filters, minPrice: 0 })}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    )}
                    {filters.maxPrice < 100 && (
                      <Chip
                        label={`Max Price: $${filters.maxPrice}`}
                        onDelete={() => setFilters({ ...filters, maxPrice: 100 })}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    )}
                    {filters.minRating > 0 && (
                      <Chip
                        label={`Min Rating: ${filters.minRating}★`}
                        onDelete={() => setFilters({ ...filters, minRating: 0 })}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    )}
                    {filters.inStock && (
                      <Chip
                        label="In Stock Only"
                        onDelete={() => setFilters({ ...filters, inStock: false })}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    )}
                    <Chip
                      label="Clear All"
                      onClick={clearFilters}
                      size="small"
                      color="secondary"
                      variant="outlined"
                    />
                  </Stack>
                </Box>
              )}
            </Box>

            {/* Products Grid/List */}
            {loading ? (
              <Grid container spacing={3}>
                {Array.from({ length: 8 }).map((_, index) => (
                  <Grid item xs={12} sm={6} md={viewMode === 'grid' ? 4 : 12} key={index}>
                    <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2 }} />
                  </Grid>
                ))}
              </Grid>
            ) : filteredAndSortedProducts.length === 0 ? (
              <Alert
                severity="info"
                sx={{
                  borderRadius: 2,
                  '& .MuiAlert-message': {
                    width: '100%',
                    textAlign: 'center',
                  },
                }}
              >
                <Typography variant="h6" gutterBottom>
                  No products found
                </Typography>
                <Typography variant="body2">
                  Try adjusting your search criteria or filters to find what you're looking for.
                </Typography>
              </Alert>
            ) : (
              <>
                <Grid container spacing={3}>
                  {paginatedProducts.map((product) => (
                    <Grid
                      item
                      xs={12}
                      sm={viewMode === 'list' ? 12 : 6}
                      md={viewMode === 'list' ? 12 : 4}
                      key={product.id}
                      sx={{pl : "8px !important"}}
                    >
                      <ProductCard product={product} variant={viewMode} />
                    </Grid>
                  ))}
                </Grid>

                {/* Pagination */}
                {(filteredAndSortedProducts.length > itemsPerPage || totalPages > 1) && (
                  <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
                    <Pagination
                      count={Math.max(totalPages, 1)}
                      page={currentPage}
                      onChange={handlePageChange}
                      color="primary"
                      size="large"
                      showFirstButton
                      showLastButton
                      sx={{
                        '& .MuiPaginationItem-root': {
                          fontSize: '1rem',
                          fontWeight: 500,
                        },
                      }}
                    />
                  </Box>
                )}

              </>
            )}
          </Grid>
        </Grid>

        {/* Mobile Filters Drawer */}
        <Drawer
          anchor="left"
          open={filtersOpen}
          onClose={() => setFiltersOpen(false)}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              width: 300,
              p: 2,
            },
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">Filters</Typography>
            <IconButton onClick={() => setFiltersOpen(false)}>
              <Close />
            </IconButton>
          </Box>
          <Filters
            onClose={() => setFiltersOpen(false)}
            onCategoryFilter={onCategoryFilter}
          />
        </Drawer>

        {/* Mobile Filter FAB */}
        {isMobile && (
          <Fab
            color="primary"
            onClick={() => setFiltersOpen(true)}
            sx={{
              position: 'fixed',
              bottom: { xs: 20, sm: 80 },
              right: { xs: 16, sm: 20 },
              zIndex: 1000,
              width: { xs: 56, sm: 64 },
              height: { xs: 56, sm: 64 },
              boxShadow: '0 8px 25px var(--shadow-brand)',
              '&:hover': {
                transform: 'scale(1.1)',
                boxShadow: '0 12px 35px var(--shadow-brand)',
              },
              '&:active': {
                transform: 'scale(0.95)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            <FilterList sx={{ fontSize: { xs: 24, sm: 28 } }} />
          </Fab>
        )}
      </Container>
    </Box>
  );
};

export default ProductsPage;
