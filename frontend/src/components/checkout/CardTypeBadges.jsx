import { Box, InputAdornment } from '@mui/material';
import { cardType } from '@/lib/checkout-format';

const TYPES = ['visa', 'mastercard', 'amex', 'discover'];
const badgeSx = (active) => ({
  width: 24, height: 16, borderRadius: 1,
  backgroundColor: active ? 'var(--color-primary)' : 'var(--color-neutral-300)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontSize: '0.6rem', color: 'white', fontWeight: 600,
});

const CardTypeBadges = ({ number }) => {
  const detected = cardType(number);
  return (
    <InputAdornment position="end">
      <Box sx={{ display: 'flex', gap: 0.5 }}>
        {TYPES.map((t) => (
          <Box key={t} sx={badgeSx(detected === t)}>{t.slice(0, 1).toUpperCase()}</Box>
        ))}
      </Box>
    </InputAdornment>
  );
};

export default CardTypeBadges;
