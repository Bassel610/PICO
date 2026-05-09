import { Box } from '@mui/material';
import Hero from '@/components/home/Hero';
import Slider from '@/components/home/Slider';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import CategoriesShowcase from '@/components/home/CategoriesShowcase';
import WhyPicoSpider from '@/components/home/WhyPicoSpider';
import Testimonials from '@/components/home/Testimonials';
import CallToAction from '@/components/home/CallToAction';

const Home = () => (
  <Box sx={{ minHeight: '100vh' }}>
    <Hero />
    <Box sx={{ my: { xs: 4, md: 6 } }}><Slider /></Box>
    <FeaturedProducts />
    <CategoriesShowcase />
    <WhyPicoSpider />
    <Testimonials />
    <CallToAction />
  </Box>
);

export default Home;
