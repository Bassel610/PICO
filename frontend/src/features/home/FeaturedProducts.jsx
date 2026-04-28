import { useEffect, useMemo } from 'react';
import { Box, Container, Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useMainContext } from '@/store/MainContext';
import ProductCard from '@/features/products/ProductCard';
import SectionHeader from '@/components/SectionHeader';

const FeaturedProducts = () => {
  const { products, loadAllProducts, productsLoaded, productsLoading } = useMainContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!productsLoaded && !productsLoading && products.length === 0) {
      loadAllProducts();
    }
  }, [loadAllProducts, productsLoaded, productsLoading, products.length]);

  // Top six by rating (descending). Falls back to whatever exists if there
  // aren't six rated products yet — avoids the empty-state for a small catalog.
  const featuredProducts = useMemo(() => {
    if (!products?.length) return [];
    return [...products]
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 6);
  }, [products]);

  const handleViewAllProducts = () => navigate('/products');

  return (
    <Box sx={{ py: { xs: 6, md: 8 }, backgroundColor: 'var(--color-background-default)' }}>
      <Container maxWidth="lg">
        <SectionHeader
          subtitle="Best Sellers"
          title="Featured Products"
          description="Discover our most popular organic products, loved by customers for their exceptional quality and freshness."
          actionText="View All Products"
          onActionClick={handleViewAllProducts}
        />

        <Grid container spacing={3}>
          {productsLoading
            ? Array.from({ length: 6 }).map((_, index) => (
                <Grid item xs={12} sm={6} md={4} key={`skeleton-${index}`}>
                  <ProductCard loading />
                </Grid>
              ))
            : featuredProducts.map((product) => (
                <Grid item xs={12} sm={6} md={4} key={product.id}>
                  <ProductCard product={product} />
                </Grid>
              ))}
        </Grid>

        {!productsLoading && featuredProducts.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8, color: 'var(--color-text-secondary)' }}>
            Our catalog is being curated. Check back soon for hand-picked produce.
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default FeaturedProducts;
