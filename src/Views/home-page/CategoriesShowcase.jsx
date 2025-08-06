import { Box, Container, Grid, Card, CardMedia, CardContent, Typography, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { useMainContext } from '../../Context/context';
import SectionHeader from '../../Component/SectionHeader';

const CategoriesShowcase = ({ setMain }) => {
  const { products, categories } = useMainContext();

  const categoryData = [
    {
      name: categories.FRUITS,
      description: 'Fresh, juicy fruits packed with vitamins and natural sweetness',
      image: products.find(p => p.category === categories.FRUITS)?.image,
      color: '#FF6B6B',
      count: products.filter(p => p.category === categories.FRUITS).length,
    },
    {
      name: categories.VEGGIES,
      description: 'Crisp vegetables rich in nutrients and perfect for healthy meals',
      image: products.find(p => p.category === categories.VEGGIES)?.image,
      color: '#4ECDC4',
      count: products.filter(p => p.category === categories.VEGGIES).length,
    },
    {
      name: categories.HERBS,
      description: 'Aromatic herbs to enhance your culinary creations',
      image: products.find(p => p.category === categories.HERBS)?.image,
      color: '#45B7D1',
      count: products.filter(p => p.category === categories.HERBS).length,
    },
    {
      name: categories.HONEY,
      description: 'Pure, natural honey straight from local beekeepers',
      image: products.find(p => p.category === categories.HONEY)?.image,
      color: '#F9CA24',
      count: products.filter(p => p.category === categories.HONEY).length,
    },
    {
      name: categories.GIFT,
      description: 'Curated gift sets perfect for any special occasion',
      image: products.find(p => p.category === categories.GIFT)?.image,
      color: '#A55EEA',
      count: products.filter(p => p.category === categories.GIFT).length,
    },
  ];

  const handleCategoryClick = (categoryName) => {
    setMain(categoryName);
  };

  return (
    <Box sx={{ py: { xs: 6, md: 8 }, backgroundColor: 'var(--color-background-light)' }}>
      <Container maxWidth="lg">
        <SectionHeader
          subtitle="Shop by Category"
          title="Explore Our Fresh Collections"
          description="Browse through our carefully curated categories of organic produce and artisanal products."
          centered
        />

        <Grid container spacing={3}>
          {categoryData.map((category, index) => (
            <Grid item xs={12} sm={6} md={index < 2 ? 6 : 4} key={category.name}>
              <Card
                sx={{
                  height: '100%',
                  borderRadius: 3,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease-in-out',
                  position: 'relative',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                  },
                  '&:hover .category-overlay': {
                    opacity: 1,
                  },
                  '&:hover .category-image': {
                    transform: 'scale(1.1)',
                  },
                }}
                onClick={() => handleCategoryClick(category.name)}
              >
                {/* Category Image */}
                <Box sx={{ position: 'relative', height: { xs: 200, md: index < 2 ? 300 : 250 }, overflow: 'hidden' }}>
                  {category.image ? (
                    <CardMedia
                      component="img"
                      height="100%"
                      image={category.image}
                      alt={category.name}
                      className="category-image"
                      sx={{
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease',
                      }}
                    />
                  ) : (
                    <Box
                      sx={{
                        height: '100%',
                        background: `linear-gradient(135deg, ${category.color}20 0%, ${category.color}40 100%)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Typography variant="h4" sx={{ color: category.color, fontWeight: 700 }}>
                        {category.name}
                      </Typography>
                    </Box>
                  )}

                  {/* Color Overlay */}
                  <Box
                    className="category-overlay"
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: `linear-gradient(135deg, ${category.color}60 0%, ${category.color}20 100%)`,
                      opacity: 0,
                      transition: 'opacity 0.3s ease',
                    }}
                  />

                  {/* Product Count Badge */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 16,
                      right: 16,
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: 2,
                      px: 2,
                      py: 0.5,
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 600,
                        color: category.color,
                        fontSize: '0.8rem',
                      }}
                    >
                      {category.count} items
                    </Typography>
                  </Box>
                </Box>

                {/* Category Info */}
                <CardContent sx={{ p: 3 }}>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      mb: 1,
                      color: 'var(--color-text-primary)',
                      fontSize: { xs: '1.3rem', md: '1.5rem' },
                    }}
                  >
                    {category.name}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      color: 'var(--color-text-secondary)',
                      mb: 2,
                      lineHeight: 1.6,
                    }}
                  >
                    {category.description}
                  </Typography>

                  <Button
                    variant="text"
                    endIcon={<ArrowForward />}
                    sx={{
                      color: category.color,
                      fontWeight: 600,
                      textTransform: 'none',
                      p: 0,
                      '&:hover': {
                        backgroundColor: 'transparent',
                        '& .MuiSvgIcon-root': {
                          transform: 'translateX(4px)',
                        },
                      },
                      '& .MuiSvgIcon-root': {
                        transition: 'transform 0.3s ease',
                      },
                    }}
                  >
                    Shop {category.name}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default CategoriesShowcase;
