import { Box } from "@mui/material"
import HeroSection from "../Views/home-page/HeroSection"
import Slider from "../Views/home-page/Slider"
import FeaturedProducts from "../Views/home-page/FeaturedProducts"
import CategoriesShowcase from "../Views/home-page/CategoriesShowcase"
import Testimonials from "../Views/home-page/Testimonials"
import CallToAction from "../Views/home-page/CallToAction"

export const Home_page = ({ setMain, onProductClick }) => {
  return (
    <Box sx={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <HeroSection />

      {/* Image Slider */}
      <Box sx={{ my: { xs: 4, md: 6 } }}>
        <Slider />
      </Box>

      {/* Featured Products */}
      <FeaturedProducts onProductClick={onProductClick} />

      {/* Categories Showcase */}
      <CategoriesShowcase setMain={setMain} />

      {/* Customer Testimonials */}
      <Testimonials />

      {/* Call to Action */}
      <CallToAction />
    </Box>
  )
}
