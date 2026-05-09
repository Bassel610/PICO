import { Card, CardContent, Box, Typography, Rating, Stack, Avatar } from '@mui/material';
import { FormatQuote } from '@mui/icons-material';
import { initialsOf } from '@/lib/initials';

const CARD_SX = {
  height: '100%', borderRadius: 3, border: '1px solid var(--color-border-light)',
  transition: 'all 0.3s ease-in-out', position: 'relative', overflow: 'visible',
  '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 12px 30px rgba(0,0,0,0.1)', borderColor: 'var(--color-primary)' },
};
const QUOTE_SX = {
  position: 'absolute', top: -15, left: 20,
  backgroundColor: 'var(--color-primary)', borderRadius: '50%', width: 40, height: 40,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
};
const AVATAR_SX = {
  width: 50, height: 50, border: '2px solid var(--color-secondary)',
  backgroundColor: 'var(--color-primary)', color: 'white', fontWeight: 600,
};

const TestimonialCard = ({ testimonial }) => (
  <Card sx={CARD_SX}>
    <Box sx={QUOTE_SX}><FormatQuote sx={{ color: 'white', fontSize: 20 }} /></Box>
    <CardContent sx={{ p: 3, pt: 4 }}>
      <Rating value={testimonial.rating} readOnly size="small" sx={{ mb: 2, '& .MuiRating-iconFilled': { color: '#FFD700' } }} />
      <Typography variant="body1" sx={{ lineHeight: 1.6, mb: 3, fontSize: '0.95rem', fontStyle: 'italic' }}>
        "{testimonial.comment}"
      </Typography>
      <Stack direction="row" alignItems="center" spacing={2}>
        <Avatar alt={testimonial.name} sx={AVATAR_SX}>{initialsOf(testimonial.name)}</Avatar>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, fontSize: '0.95rem' }}>{testimonial.name}</Typography>
          <Typography variant="body2" sx={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>{testimonial.role}</Typography>
        </Box>
      </Stack>
    </CardContent>
  </Card>
);

export default TestimonialCard;
