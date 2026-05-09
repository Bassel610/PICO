import { useEffect } from 'react';
import { Box, Container, Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useMainContext } from '@/store/MainContext';
import SectionHeader from '@/atoms/SectionHeader';
import ProductCard from '@/components/products/ProductCard';
import { HOME_TEXT } from '@/constants/home.text';
import { featuredByRating } from '@/lib/home.calc';

const SECTION_SX = { py: { xs: 6, md: 8 }, backgroundColor: 'var(--color-background-default)' };

const FeaturedProducts = () => {
  const { products, loadAllProducts, productsLoaded, productsLoading } = useMainContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!productsLoaded && !productsLoading && products.length === 0) loadAllProducts();
  }, [loadAllProducts, productsLoaded, productsLoading, products.length]);

  const featured = featuredByRating(products);
  const tiles = productsLoading ? Array.from({ length: 6 }) : featured;

  return (
    <Box sx={SECTION_SX}>
      <Container maxWidth="lg">
        <SectionHeader
          subtitle={HOME_TEXT.featured.subtitle}
          title={HOME_TEXT.featured.title}
          description={HOME_TEXT.featured.description}
          actionText={HOME_TEXT.featured.action}
          onActionClick={() => navigate('/products')}
        />
        <Grid container spacing={3}>
          {tiles.map((p, i) => (
            <Grid item xs={12} sm={6} md={4} key={p?.id ?? `skeleton-${i}`}>
              <ProductCard product={p} loading={productsLoading} />
            </Grid>
          ))}
        </Grid>
        {!productsLoading && featured.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8, color: 'var(--color-text-secondary)' }}>
            {HOME_TEXT.featured.empty}
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default FeaturedProducts;
