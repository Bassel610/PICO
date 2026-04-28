import { Box, Typography, Button, Stack, Container, Grid } from '@mui/material';
import { ShoppingCart, LocalShipping, Star } from '@mui/icons-material';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import { useNavigate } from 'react-router-dom';
import { useMainContext } from '@/store/MainContext';

const Hero = () => {
  const { logoTrans } = useMainContext();
  const navigate = useNavigate();

  const features = [
    {
      icon: <WaterDropIcon />,
      title: 'Organic & Fresh',
      description: '100% organic produce'
    },
    {
      icon: <LocalShipping />,
      title: 'Fast Delivery',
      description: 'Same day delivery'
    },
    {
      icon: <Star />,
      title: 'Premium Quality',
      description: 'Hand-picked selection'
    }
  ];

  return (
    <Box
      sx={{
        background: 'var(--gradient-background)',
        minHeight: { xs: '70vh', md: '80vh' },
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          right: 0,
          width: '50%',
          height: '100%',
          background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23FDE9E9" fill-opacity="0.3"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.5,
        },
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          {/* Left Content */}
          <Grid item xs={12} md={6}>
            <Box sx={{ pr: { md: 4 } }}>
              <Typography
                variant="overline"
                sx={{
                  color: 'var(--color-primary)',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  fontSize: '0.9rem',
                  mb: 2,
                  display: 'block',
                }}
              >
                Welcome to Pico
              </Typography>

              <Typography
                variant="h1"
                sx={{
                  fontWeight: 800,
                  color: 'var(--color-text-primary)',
                  mb: 3,
                  fontSize: { xs: '2.5rem', md: '3.5rem', lg: '4rem' },
                  lineHeight: 1.1,
                  '& .highlight': {
                    color: 'var(--color-primary)',
                    position: 'relative',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: '10%',
                      left: 0,
                      right: 0,
                      height: '20%',
                      backgroundColor: 'var(--color-secondary)',
                      zIndex: -1,
                      borderRadius: '4px',
                    },
                  },
                }}
              >
                Fresh & <span className="highlight">Organic</span> Produce Delivered
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  color: 'var(--color-text-secondary)',
                  mb: 4,
                  fontSize: { xs: '1.1rem', md: '1.3rem' },
                  lineHeight: 1.5,
                  fontWeight: 400,
                }}
              >
                Discover the finest selection of fresh fruits, vegetables, herbs, and honey. 
                Sourced directly from local organic farms to your table.
              </Typography>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 4 }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<ShoppingCart />}
                  onClick={() => navigate('/products')}
                  sx={{
                    backgroundColor: 'var(--color-primary)',
                    color: 'white',
                    px: { xs: 3, md: 4 },
                    py: { xs: 1.2, md: 1.5 },
                    fontSize: { xs: '0.9rem', md: '1rem' },
                    fontWeight: 600,
                    borderRadius: 3,
                    textTransform: 'none',
                    boxShadow: '0 8px 25px var(--shadow-brand)',
                    minHeight: { xs: '48px', md: 'auto' },
                    width: { xs: '100%', sm: 'auto' },
                    '&:hover': {
                      backgroundColor: 'var(--color-primary-dark)',
                      transform: { xs: 'none', md: 'translateY(-2px)' },
                      boxShadow: '0 12px 35px var(--shadow-brand)',
                    },
                    '&:active': {
                      transform: 'scale(0.98)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Shop Now
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate('/about')}
                  sx={{
                    borderColor: 'var(--color-primary)',
                    color: 'var(--color-primary)',
                    px: { xs: 3, md: 4 },
                    py: { xs: 1.2, md: 1.5 },
                    fontSize: { xs: '0.9rem', md: '1rem' },
                    fontWeight: 600,
                    borderRadius: 3,
                    textTransform: 'none',
                    borderWidth: '2px',
                    minHeight: { xs: '48px', md: 'auto' },
                    width: { xs: '100%', sm: 'auto' },
                    '&:hover': {
                      backgroundColor: 'var(--color-primary)',
                      color: 'white',
                      borderColor: 'var(--color-primary)',
                      borderWidth: '2px',
                    },
                    '&:active': {
                      transform: 'scale(0.98)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Learn More
                </Button>
              </Stack>

              {/* Features */}
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={{ xs: 2, sm: 3 }}
                sx={{
                  '& > *': {
                    flex: { sm: 1 },
                  },
                }}
              >
                {features.map((feature, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: { xs: 1, sm: 1.5 },
                      p: { xs: 1.5, sm: 0 },
                      borderRadius: { xs: 2, sm: 0 },
                      backgroundColor: { xs: 'rgba(255, 255, 255, 0.5)', sm: 'transparent' },
                      backdropFilter: { xs: 'blur(10px)', sm: 'none' },
                      border: { xs: '1px solid rgba(255, 255, 255, 0.2)', sm: 'none' },
                    }}
                  >
                    <Box
                      sx={{
                        backgroundColor: 'var(--color-secondary)',
                        color: 'var(--color-primary)',
                        p: { xs: 1.2, sm: 1 },
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minWidth: { xs: '44px', sm: 'auto' },
                        minHeight: { xs: '44px', sm: 'auto' },
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontWeight: 600,
                          color: 'var(--color-text-primary)',
                          fontSize: { xs: '0.85rem', sm: '0.9rem' },
                          lineHeight: 1.2,
                        }}
                      >
                        {feature.title}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: 'var(--color-text-secondary)',
                          fontSize: { xs: '0.75rem', sm: '0.8rem' },
                          lineHeight: 1.3,
                          display: 'block',
                        }}
                      >
                        {feature.description}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Box>
          </Grid>

          {/* Right Content - Hero Image */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: { xs: '300px', md: '500px' },
              }}
            >
              {/* Decorative circles */}
              <Box
                sx={{
                  position: 'absolute',
                  width: '80%',
                  height: '80%',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--color-secondary) 0%, var(--color-secondary-light) 100%)',
                  opacity: 0.3,
                  animation: 'float 6s ease-in-out infinite',
                  '@keyframes float': {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                  },
                }}
              />
              
              <Box
                sx={{
                  position: 'absolute',
                  width: '60%',
                  height: '60%',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%)',
                  opacity: 0.1,
                  animation: 'float 4s ease-in-out infinite reverse',
                }}
              />

              {/* Logo/Brand Image */}
              <Box
                sx={{
                  position: 'relative',
                  zIndex: 2,
                  textAlign: 'center',
                }}
              >
                <img
                  src={logoTrans}
                  alt="Pico Fresh Produce"
                  style={{
                    maxWidth: '200px',
                    height: 'auto',
                    filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.1))',
                  }}
                />
                <Typography
                  variant="h6"
                  sx={{
                    mt: 2,
                    color: 'var(--color-primary)',
                    fontWeight: 600,
                    fontSize: '1.2rem',
                  }}
                >
                  Farm to Table Excellence
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Hero;
