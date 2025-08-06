import { useState, useEffect } from "react";
import { Box, IconButton, Typography, Button } from "@mui/material";
import { ChevronLeft, ChevronRight, PlayArrow, Pause } from "@mui/icons-material";
import { useMainContext } from "../../Context/context";

const Slider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const { products } = useMainContext();

  // Use featured products for the slider
  const featuredProducts = products.filter(product => product.rating >= 4.7).slice(0, 5);
  const sliderImages = featuredProducts.map(product => product.image);

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying || sliderImages.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % sliderImages.length);
    }, 4000); // Autoplay every 4 seconds

    return () => clearInterval(interval);
  }, [sliderImages.length, isPlaying]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % sliderImages.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + sliderImages.length) % sliderImages.length);
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  if (sliderImages.length === 0) {
    return (
      <Box
        sx={{
          width: "100%",
          height: "500px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "var(--color-neutral-100)",
        }}
      >
        <Typography variant="h6" color="text.secondary">
          No featured products available
        </Typography>
      </Box>
    );
  }

  const currentProduct = featuredProducts[currentIndex];

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: { xs: "400px", md: "600px" },
        margin: "auto",
        overflow: "hidden",
        borderRadius: { xs: 0, md: 2 },
        boxShadow: { xs: 'none', md: '0 8px 32px rgba(0,0,0,0.1)' },
      }}
    >
      {/* Main Image */}
      <Box
        component="img"
        src={sliderImages[currentIndex]}
        alt={currentProduct?.name || `Slide ${currentIndex + 1}`}
        sx={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transition: "all 0.6s ease-in-out",
        }}
      />

      {/* Overlay Gradient */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "linear-gradient(45deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.3) 100%)",
        }}
      />

      {/* Product Information Overlay */}
      {currentProduct && (
        <Box
          sx={{
            position: "absolute",
            bottom: { xs: 80, md: 80 },
            left: { xs: 16, md: 40 },
            right: { xs: 16, md: "50%" },
            color: "white",
            zIndex: 2,
            backgroundColor: { xs: 'rgba(0,0,0,0.3)', md: 'transparent' },
            backdropFilter: { xs: 'blur(10px)', md: 'none' },
            borderRadius: { xs: 2, md: 0 },
            p: { xs: 2, md: 0 },
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              mb: 1,
              fontSize: { xs: "1.5rem", md: "2.5rem" },
              textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
            }}
          >
            {currentProduct.name}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mb: 2,
              fontSize: { xs: "0.9rem", md: "1.1rem" },
              textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
              display: { xs: "none", sm: "block" },
            }}
          >
            {currentProduct.description}
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: "var(--color-secondary-light)",
                fontSize: { xs: "1.2rem", md: "1.5rem" },
              }}
            >
              ${currentProduct.price}
            </Typography>
            {currentProduct.originalPrice > currentProduct.price && (
              <Typography
                variant="body2"
                sx={{
                  textDecoration: "line-through",
                  color: "rgba(255,255,255,0.7)",
                  fontSize: { xs: "0.9rem", md: "1rem" },
                }}
              >
                ${currentProduct.originalPrice}
              </Typography>
            )}
          </Box>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "var(--color-primary)",
              color: "white",
              px: { xs: 2, md: 3 },
              py: { xs: 1, md: 1.5 },
              fontSize: { xs: "0.8rem", md: "1rem" },
              fontWeight: 600,
              borderRadius: 2,
              textTransform: "none",
              "&:hover": {
                backgroundColor: "var(--color-primary-dark)",
                transform: "translateY(-2px)",
                boxShadow: "0 8px 25px rgba(166, 26, 53, 0.3)",
              },
              transition: "all 0.3s ease",
            }}
          >
            Shop Now
          </Button>
        </Box>
      )}

      {/* Navigation Buttons */}
      <IconButton
        onClick={handlePrev}
        sx={{
          position: "absolute",
          top: "50%",
          left: { xs: 10, md: 20 },
          transform: "translateY(-50%)",
          color: "white",
          backgroundColor: "rgba(255, 255, 255, 0.2)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          width: { xs: 40, md: 50 },
          height: { xs: 40, md: 50 },
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.3)",
            transform: "translateY(-50%) scale(1.1)",
          },
          transition: "all 0.3s ease",
        }}
      >
        <ChevronLeft sx={{ fontSize: { xs: 20, md: 24 } }} />
      </IconButton>

      <IconButton
        onClick={handleNext}
        sx={{
          position: "absolute",
          top: "50%",
          right: { xs: 10, md: 20 },
          transform: "translateY(-50%)",
          color: "white",
          backgroundColor: "rgba(255, 255, 255, 0.2)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          width: { xs: 40, md: 50 },
          height: { xs: 40, md: 50 },
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.3)",
            transform: "translateY(-50%) scale(1.1)",
          },
          transition: "all 0.3s ease",
        }}
      >
        <ChevronRight sx={{ fontSize: { xs: 20, md: 24 } }} />
      </IconButton>

      {/* Play/Pause Button */}
      <IconButton
        onClick={togglePlayPause}
        sx={{
          position: "absolute",
          top: { xs: 15, md: 20 },
          right: { xs: 15, md: 20 },
          color: "white",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          backdropFilter: "blur(10px)",
          width: { xs: 35, md: 40 },
          height: { xs: 35, md: 40 },
          "&:hover": {
            backgroundColor: "rgba(0, 0, 0, 0.5)",
          },
        }}
      >
        {isPlaying ? (
          <Pause sx={{ fontSize: { xs: 18, md: 20 } }} />
        ) : (
          <PlayArrow sx={{ fontSize: { xs: 18, md: 20 } }} />
        )}
      </IconButton>

      {/* Pagination Dots */}
      <Box
        sx={{
          position: "absolute",
          bottom: { xs: 15, md: 20 },
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 1,
          zIndex: 2,
        }}
      >
        {sliderImages.map((_, index) => (
          <Box
            key={index}
            onClick={() => handleDotClick(index)}
            sx={{
              width: { xs: 8, md: 12 },
              height: { xs: 8, md: 12 },
              borderRadius: "50%",
              backgroundColor: currentIndex === index ? "white" : "rgba(255, 255, 255, 0.5)",
              cursor: "pointer",
              transition: "all 0.3s ease",
              "&:hover": {
                backgroundColor: currentIndex === index ? "white" : "rgba(255, 255, 255, 0.8)",
                transform: "scale(1.2)",
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default Slider;
