import { useState } from 'react';
import { Box, Typography, Stack, TextField, Button, InputAdornment } from '@mui/material';
import { Email } from '@mui/icons-material';
import { HOME_TEXT } from '@/constants/home.text';

const CARD_SX = {
  backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(20px)',
  borderRadius: 4, p: 4, border: '1px solid rgba(255, 255, 255, 0.2)',
};
const FIELD_SX = {
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: 2,
    '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.3)' },
    '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.5)' },
    '&.Mui-focused fieldset': { borderColor: 'white' },
    '& input': { color: 'white', '&::placeholder': { color: 'rgba(255, 255, 255, 0.7)' } },
  },
};
const BTN_SX = {
  backgroundColor: 'white', color: 'var(--color-primary)',
  py: 1.5, fontSize: '1rem', fontWeight: 600, borderRadius: 2, textTransform: 'none',
  '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.95)' },
};

const NewsletterCard = () => {
  const [email, setEmail] = useState('');
  const submit = (e) => { e.preventDefault(); setEmail(''); };
  return (
    <Box sx={CARD_SX}>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '1.5rem', md: '2rem' }, textAlign: 'center' }}>
        {HOME_TEXT.cta.newsletterTitle}
      </Typography>
      <Typography variant="body1" sx={{ mb: 3, textAlign: 'center', color: 'rgba(255, 255, 255, 0.9)', fontSize: '1rem', lineHeight: 1.6 }}>
        {HOME_TEXT.cta.newsletterBody}
      </Typography>
      <Box component="form" onSubmit={submit} sx={{ mb: 3 }}>
        <Stack spacing={2}>
          <TextField
            fullWidth
            placeholder={HOME_TEXT.cta.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start"><Email sx={{ color: 'rgba(255, 255, 255, 0.7)' }} /></InputAdornment> }}
            sx={FIELD_SX}
          />
          <Button type="submit" variant="contained" size="large" fullWidth sx={BTN_SX}>
            {HOME_TEXT.cta.submit}
          </Button>
        </Stack>
      </Box>
      <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.8rem' }}>
        {HOME_TEXT.cta.smallPrint}
      </Typography>
    </Box>
  );
};

export default NewsletterCard;
