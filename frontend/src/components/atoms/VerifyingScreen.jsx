import { Box, Typography } from '@mui/material';
import { ShieldOutlined } from '@mui/icons-material';

const PAGE_SX = {
  minHeight: '70vh',
  display: 'grid',
  placeItems: 'center',
  px: 3,
  py: 6,
  background: 'radial-gradient(circle at top, rgba(166,26,53,0.06), transparent 60%)',
};

const CARD_SX = {
  position: 'relative',
  textAlign: 'center',
  px: { xs: 4, sm: 6 },
  py: { xs: 5, sm: 6 },
  borderRadius: '14px 18px 18px 14px',
  background: 'white',
  boxShadow: '0 30px 60px -28px rgba(15, 23, 42, 0.25), 0 8px 18px -10px rgba(15, 23, 42, 0.15)',
  '&::before': {
    content: '""',
    position: 'absolute',
    left: 0, top: 0, bottom: 0,
    width: 5,
    background: 'var(--color-primary)',
  },
};

const RING_SX = {
  position: 'relative',
  width: 84,
  height: 84,
  margin: '0 auto 28px',
  display: 'grid',
  placeItems: 'center',
  borderRadius: '50%',
  background: 'rgba(166, 26, 53, 0.08)',
  '&::before, &::after': {
    content: '""',
    position: 'absolute',
    inset: 0,
    borderRadius: '50%',
    border: '2px solid transparent',
    borderTopColor: 'var(--color-primary)',
    animation: 'verifySpin 1.4s linear infinite',
  },
  '&::after': {
    inset: 8,
    borderTopColor: 'transparent',
    borderRightColor: 'var(--color-primary)',
    animationDuration: '2s',
    animationDirection: 'reverse',
  },
  '@keyframes verifySpin': {
    to: { transform: 'rotate(360deg)' },
  },
};

const TAG_SX = {
  fontSize: '0.7rem',
  fontWeight: 800,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: 'var(--color-primary)',
  display: 'block',
  mb: 1.5,
};

const TITLE_SX = {
  fontWeight: 700,
  fontSize: { xs: '1.4rem', sm: '1.7rem' },
  lineHeight: 1.2,
  color: '#0f172a',
  mb: 1,
  letterSpacing: '-0.01em',
};

const HINT_SX = {
  color: '#64748b',
  fontSize: '0.92rem',
  maxWidth: 360,
  mx: 'auto',
};

const VerifyingScreen = ({ title = 'Verifying access', hint = 'Confirming your admin permissions. This takes a moment.' }) => (
  <Box sx={PAGE_SX}>
    <Box sx={CARD_SX}>
      <Box sx={RING_SX}>
        <ShieldOutlined sx={{ fontSize: 32, color: 'var(--color-primary)' }} />
      </Box>
      <Typography component="span" sx={TAG_SX}>Secure check</Typography>
      <Typography component="h2" sx={TITLE_SX}>{title}</Typography>
      <Typography sx={HINT_SX}>{hint}</Typography>
    </Box>
  </Box>
);

export default VerifyingScreen;
