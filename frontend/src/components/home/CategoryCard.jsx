import { Card, CardMedia, CardContent, Box, Typography, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { HOME_TEXT } from '@/constants/home.text';

const CARD_SX = {
  height: '100%', borderRadius: 3, overflow: 'hidden', cursor: 'pointer',
  transition: 'all 0.3s ease-in-out', position: 'relative',
  '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' },
  '&:hover .category-overlay': { opacity: 1 },
  '&:hover .category-image': { transform: 'scale(1.1)' },
};
const COUNT_SX = {
  position: 'absolute', top: 16, right: 16,
  backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)',
  borderRadius: 2, px: 2, py: 0.5,
};

const CategoryCard = ({ category, onClick }) => (
  <Card sx={CARD_SX} onClick={() => onClick(category.name)}>
    <Box sx={{ position: 'relative', height: { xs: 200, md: 250 }, overflow: 'hidden' }}>
      {category.image ? (
        <CardMedia component="img" height="100%" image={category.image} alt={category.name}
          className="category-image" sx={{ objectFit: 'cover', transition: 'transform 0.5s ease' }} />
      ) : (
        <Box sx={{ height: '100%', background: `linear-gradient(135deg, ${category.color}20 0%, ${category.color}40 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography variant="h4" sx={{ color: category.color, fontWeight: 700 }}>{category.name}</Typography>
        </Box>
      )}
      <Box className="category-overlay" sx={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${category.color}60 0%, ${category.color}20 100%)`, opacity: 0, transition: 'opacity 0.3s ease' }} />
      <Box sx={COUNT_SX}>
        <Typography variant="caption" sx={{ fontWeight: 600, color: category.color, fontSize: '0.8rem' }}>
          {HOME_TEXT.categories.countLabel(category.count)}
        </Typography>
      </Box>
    </Box>
    <CardContent sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: '1.3rem', md: '1.5rem' } }}>{category.name}</Typography>
      <Typography variant="body2" sx={{ color: 'var(--color-text-secondary)', mb: 2, lineHeight: 1.6 }}>{category.description}</Typography>
      <Button variant="text" endIcon={<ArrowForward />} sx={{ color: category.color, fontWeight: 600, textTransform: 'none', p: 0 }}>
        {HOME_TEXT.categories.cta(category.name)}
      </Button>
    </CardContent>
  </Card>
);

export default CategoryCard;
