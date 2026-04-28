import { Box } from '@mui/material';
import Hero from '@/features/home/Hero';
import Slider from '@/features/home/Slider';
import FeaturedProducts from '@/features/home/FeaturedProducts';
import CategoriesShowcase from '@/features/home/CategoriesShowcase';
import WhyPicoSpider from '@/features/home/WhyPicoSpider';
import Testimonials from '@/features/home/Testimonials';
import CallToAction from '@/features/home/CallToAction';

export default function Home() {
  return (
    <Box sx={{ minHeight: '100vh' }}>
      <Hero />
      <Box sx={{ my: { xs: 4, md: 6 } }}>
        <Slider />
      </Box>
      <FeaturedProducts />
      <CategoriesShowcase />
      <WhyPicoSpider />
      <Testimonials />
      <CallToAction />
    </Box>
  );
}
