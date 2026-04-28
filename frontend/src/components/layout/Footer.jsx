import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Stack,
  Typography,
  IconButton,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import TwitterIcon from '@mui/icons-material/Twitter';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useMainContext } from '@/store/MainContext';
import { getSiteContent } from '@/api/site-content.api';

// Defaults shown until /site-content/footer is loaded (or if it fails).
const DEFAULT_FOOTER = {
  description:
    "Your trusted source for fresh, organic produce. We bring nature's best directly to your table with quality you can taste.",
  social: { instagram: '#', facebook: '#', whatsapp: '#', twitter: '#' },
  contact: {
    phone: '+1 (555) 123-4567',
    email: 'hello@pico.com',
    address: '123 Fresh St, Organic City',
  },
  copyright: '© 2024 Pico. All rights reserved.',
};

const SOCIAL_ICONS = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  whatsapp: WhatsAppIcon,
  twitter: TwitterIcon,
};

const linkStyle = {
  color: 'rgba(255, 255, 255, 0.9)',
  textDecoration: 'none',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  fontSize: { xs: '0.8rem', md: '0.9rem' },
  '&:hover': { color: 'white', textDecoration: 'underline' },
};

const socialIconStyle = {
  color: 'white',
  transition: 'all 0.3s ease',
  '&:hover': { color: 'var(--color-secondary-light)', transform: 'translateY(-3px)' },
};

export default function Footer() {
  const { logo } = useMainContext();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [content, setContent] = useState(DEFAULT_FOOTER);

  useEffect(() => {
    let cancelled = false;
    getSiteContent('footer')
      .then((doc) => {
        if (!cancelled && doc?.content) setContent({ ...DEFAULT_FOOTER, ...doc.content });
      })
      .catch(() => {
        /* fall back to defaults on error */
      });
    return () => {
      cancelled = true;
    };
  }, []);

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
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2, md: 4 } }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 3, sm: 4, md: 6 }}
          justifyContent="space-between"
          alignItems={{ xs: 'center', md: 'flex-start' }}
        >
          {/* Brand */}
          <Box sx={{ textAlign: { xs: 'center', md: 'left' }, maxWidth: 300 }}>
            <Box sx={{ mb: 2 }}>
              <img src={logo} alt="Pico Logo" style={{ height: isMobile ? 60 : 80, width: 'auto' }} />
            </Box>
            <Typography
              variant="body2"
              sx={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.6, mb: 3 }}
            >
              {content.description}
            </Typography>
            <Stack direction="row" spacing={1} justifyContent={{ xs: 'center', md: 'flex-start' }}>
              {Object.entries(SOCIAL_ICONS).map(([key, Icon]) => {
                const href = content.social?.[key];
                if (!href) return null;
                return (
                  <IconButton
                    key={key}
                    component="a"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={socialIconStyle}
                  >
                    <Icon />
                  </IconButton>
                );
              })}
            </Stack>
          </Box>

          {/* Quick Links */}
          <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, fontSize: { xs: '1rem', md: '1.1rem' } }}>
              Quick Links
            </Typography>
            <Stack spacing={1}>
              <Typography component={Link} to="/about" sx={linkStyle}>About Us</Typography>
              <Typography component={Link} to="/products" sx={linkStyle}>Our Products</Typography>
              <Typography component={Link} to="/contact" sx={linkStyle}>Contact</Typography>
            </Stack>
          </Box>

          {/* Customer Service */}
          <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, fontSize: { xs: '1rem', md: '1.1rem' } }}>
              Customer Service
            </Typography>
            <Stack spacing={1}>
              <Typography component={Link} to="/contact" sx={linkStyle}>Contact Us</Typography>
              <Typography component={Link} to="/terms" sx={linkStyle}>Terms & Conditions</Typography>
              <Typography component={Link} to="/privacy" sx={linkStyle}>Privacy Policy</Typography>
            </Stack>
          </Box>

          {/* Contact Info */}
          <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, fontSize: { xs: '1rem', md: '1.1rem' } }}>
              Contact Info
            </Typography>
            <Stack spacing={1.5}>
              <ContactRow icon={PhoneIcon} text={content.contact?.phone} />
              <ContactRow icon={EmailIcon} text={content.contact?.email} />
              <ContactRow icon={LocationOnIcon} text={content.contact?.address} />
            </Stack>
          </Box>
        </Stack>
      </Box>

      <Divider sx={{ my: 3, borderColor: 'rgba(255,255,255,0.2)' }} />

      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2, md: 4 } }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>
            {content.copyright}
          </Typography>
          <Stack direction="row" spacing={2}>
            <Typography component={Link} to="/privacy" sx={{ ...linkStyle, fontSize: '0.8rem' }}>
              Privacy
            </Typography>
            <Typography component={Link} to="/terms" sx={{ ...linkStyle, fontSize: '0.8rem' }}>
              Terms
            </Typography>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}

function ContactRow({ icon: Icon, text }) {
  if (!text) return null;
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: { xs: 'center', md: 'flex-start' } }}>
      <Icon sx={{ fontSize: 18, color: 'var(--color-secondary-light)' }} />
      <Typography sx={{ ...linkStyle, fontSize: '0.9rem' }}>{text}</Typography>
    </Box>
  );
}
