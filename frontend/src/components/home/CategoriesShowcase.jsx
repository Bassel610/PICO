import { Box, Container, Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useMainContext } from '@/store/MainContext';
import SectionHeader from '@/atoms/SectionHeader';
import { HOME_TEXT } from '@/constants/home.text';
import { buildCategoryData } from '@/lib/home.calc';
import CategoryCard from './CategoryCard';

const CategoriesShowcase = () => {
  const { products, categories } = useMainContext();
  const navigate = useNavigate();
  const items = buildCategoryData(categories, products);

  return (
    <Box sx={{ py: { xs: 6, md: 8 }, backgroundColor: 'var(--color-background-light)' }}>
      <Container maxWidth="lg">
        <SectionHeader
          subtitle={HOME_TEXT.categories.subtitle}
          title={HOME_TEXT.categories.title}
          description={HOME_TEXT.categories.description}
          centered
        />
        <Grid container spacing={3}>
          {items.map((category, index) => (
            <Grid item xs={12} sm={6} md={index < 2 ? 6 : 4} key={category.name}>
              <CategoryCard category={category} onClick={(name) => navigate(`/products?category=${encodeURIComponent(name)}`)} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default CategoriesShowcase;
