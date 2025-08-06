import { Box, Stack, Typography, IconButton, Divider, useTheme, useMediaQuery } from '@mui/material'
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import TwitterIcon from '@mui/icons-material/Twitter';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useMainContext } from '../Context/context';

export default function Footer({ onAboutClick, onContactClick, onPrivacyClick, onTermsClick }) {
  const { logo } = useMainContext();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const socialIconStyle = {
    color: 'white',
    transition: 'all 0.3s ease',
    '&:hover': {
      color: 'var(--color-secondary-light)',
      transform: 'translateY(-3px)',
    },
  };

  const linkStyle = {
    color: 'rgba(255, 255, 255, 0.9)',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontSize: { xs: '0.8rem', md: '0.9rem' },
    '&:hover': {
      color: 'white',
      textDecoration: 'underline',
    },
  };

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'var(--color-primary)',
        color: 'white',
        mt: 'auto',
        pt: { xs: 4, md: 6 },
        pb: { xs: 2, md: 3 },
      }}
    >
      {/* Main Footer Content */}
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 4 } }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 3, sm: 4, md: 6 }}
          justifyContent="space-between"
          alignItems={{ xs: 'center', md: 'flex-start' }}
        >
          {/* Logo and Description */}
          <Box sx={{ textAlign: { xs: 'center', md: 'left' }, maxWidth: '300px' }}>
            <Box sx={{ mb: 2 }}>
              <img
                src={logo}
                alt='Pico Logo'
                style={{
                  height: isMobile ? '60px' : '80px',
                  width: 'auto',
                }}
              />
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: 'rgba(255, 255, 255, 0.8)',
                lineHeight: 1.6,
                mb: 3,
              }}
            >
              Your trusted source for fresh, organic produce. We bring nature's best directly to your table with quality you can taste.
            </Typography>

            {/* Social Media Icons */}
            <Stack direction="row" spacing={1} justifyContent={{ xs: 'center', md: 'flex-start' }}>
              <IconButton sx={socialIconStyle}>
                <InstagramIcon />
              </IconButton>
              <IconButton sx={socialIconStyle}>
                <FacebookIcon />
              </IconButton>
              <IconButton sx={socialIconStyle}>
                <WhatsAppIcon />
              </IconButton>
              <IconButton sx={socialIconStyle}>
                <TwitterIcon />
              </IconButton>
            </Stack>
          </Box>

          {/* Quick Links */}
          <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                mb: 2,
                fontSize: { xs: '1rem', md: '1.1rem' },
              }}
            >
              Quick Links
            </Typography>
            <Stack spacing={1}>
              <Typography
                sx={{...linkStyle, cursor: 'pointer'}}
                onClick={onAboutClick}
              >
                About Us
              </Typography>
              <Typography sx={linkStyle}>Our Products</Typography>
              <Typography sx={linkStyle}>Blog</Typography>
              <Typography sx={linkStyle}>Recipes</Typography>
              <Typography sx={linkStyle}>Sustainability</Typography>
            </Stack>
          </Box>

          {/* Customer Service */}
          <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                mb: 2,
                fontSize: { xs: '1rem', md: '1.1rem' },
              }}
            >
              Customer Service
            </Typography>
            <Stack spacing={1}>
              <Typography
                sx={{...linkStyle, cursor: 'pointer'}}
                onClick={onContactClick}
              >
                Contact Us
              </Typography>
              <Typography sx={linkStyle}>FAQ</Typography>
              <Typography sx={linkStyle}>Shipping Info</Typography>
              <Typography sx={linkStyle}>Returns</Typography>
              <Typography
                sx={{...linkStyle, cursor: 'pointer'}}
                onClick={onTermsClick}
              >
                Terms & Conditions
              </Typography>
            </Stack>
          </Box>

          {/* Contact Info */}
          <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                mb: 2,
                fontSize: { xs: '1rem', md: '1.1rem' },
              }}
            >
              Contact Info
            </Typography>
            <Stack spacing={1.5}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                <PhoneIcon sx={{ fontSize: 18, color: 'var(--color-secondary-light)' }} />
                <Typography sx={{ ...linkStyle, fontSize: '0.9rem' }}>+1 (555) 123-4567</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                <EmailIcon sx={{ fontSize: 18, color: 'var(--color-secondary-light)' }} />
                <Typography sx={{ ...linkStyle, fontSize: '0.9rem' }}>hello@pico.com</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                <LocationOnIcon sx={{ fontSize: 18, color: 'var(--color-secondary-light)' }} />
                <Typography sx={{ ...linkStyle, fontSize: '0.9rem' }}>123 Fresh St, Organic City</Typography>
              </Box>
            </Stack>
          </Box>
        </Stack>
      </Box>

      {/* Bottom Bar */}
      <Divider sx={{ my: 3, borderColor: 'rgba(255, 255, 255, 0.2)' }} />
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 4 } }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          <Typography
            variant="body2"
            sx={{
              color: 'rgba(255, 255, 255, 0.7)',
              fontSize: '0.8rem',
              textAlign: 'center',
            }}
          >
            © 2024 Pico. All rights reserved. Made with ❤️ for fresh food lovers.
          </Typography>
          <Stack
            direction="row"
            spacing={2}
            sx={{
              fontSize: '0.8rem',
              color: 'rgba(255, 255, 255, 0.7)',
            }}
          >
            <Typography
              sx={{ ...linkStyle, fontSize: '0.8rem', cursor: 'pointer' }}
              onClick={onPrivacyClick}
            >
              Privacy Policy
            </Typography>
            <Typography sx={{ ...linkStyle, fontSize: '0.8rem' }}>Cookie Policy</Typography>
            <Typography sx={{ ...linkStyle, fontSize: '0.8rem' }}>Sitemap</Typography>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
