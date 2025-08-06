import { useEffect } from 'react';
import { Box, Container, Grid } from '@mui/material';
import { useMainContext } from '../../Context/context';
import ProductCard from '../../Component/ProductCard';
import SectionHeader from '../../Component/SectionHeader';

const FeaturedProducts = () => {
  const { products, loadAllProducts, productsLoaded, loading } = useMainContext();

  // Load products when component mounts
  useEffect(() => {
    if (!productsLoaded && products.length === 0) {
      loadAllProducts();
    }
  }, [loadAllProducts, productsLoaded, products.length]);

  // Get featured products (high rating products)
  const featuredProducts = products
    .filter(product => product.rating >= 4.7)
    .slice(0, 6);

  const handleViewAllProducts = () => {
    // Navigate to products page
    console.log('Navigate to products page');
  };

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
          {loading ? (
            // Show skeletons while loading
            Array.from({ length: 6 }).map((_, index) => (
              <Grid item xs={12} sm={6} md={4} key={`skeleton-${index}`}>
                <ProductCard loading={true} />
              </Grid>
            ))
          ) : (
            // Show actual products
            featuredProducts.map((product) => (
              <Grid item xs={12} sm={6} md={4} key={product.id}>
                <ProductCard product={product} />
              </Grid>
            ))
          )}
        </Grid>

        {!loading && featuredProducts.length === 0 && (
          <Box
            sx={{
              textAlign: 'center',
              py: 8,
              color: 'var(--color-text-secondary)',
            }}
          >
            No featured products available at the moment.
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default FeaturedProducts;
