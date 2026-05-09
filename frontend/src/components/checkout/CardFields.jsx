import { Box, Grid, TextField, InputAdornment, IconButton } from '@mui/material';
import { useState } from 'react';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import SectionTitle from '@/atoms/SectionTitle';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';
import CardTypeBadges from './CardTypeBadges';

const F = CHECKOUT_TEXT.fields;

const CvvAdornment = ({ show, onToggle }) => (
  <InputAdornment position="end">
    <IconButton onClick={onToggle} edge="end" size="small">
      {show ? <VisibilityOff /> : <Visibility />}
    </IconButton>
  </InputAdornment>
);

const CardFields = ({ data, errors, onChange }) => {
  const [showCvv, setShowCvv] = useState(false);
  const change = (field) => (e) => onChange(field, e.target.value);
  return (
    <Box sx={{ mb: 4 }}>
      <SectionTitle sx={{ mb: 2 }}>{CHECKOUT_TEXT.cardTitle}</SectionTitle>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField fullWidth label={F.cardholderName} value={data.cardholderName} onChange={change('cardholderName')} error={!!errors.cardholderName} helperText={errors.cardholderName} required />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label={F.cardNumber}
            value={data.cardNumber}
            onChange={change('cardNumber')}
            error={!!errors.cardNumber}
            helperText={errors.cardNumber}
            placeholder="1234 5678 9012 3456"
            InputProps={{ endAdornment: <CardTypeBadges number={data.cardNumber} /> }}
            required
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label={F.expiryDate} value={data.expiryDate} onChange={change('expiryDate')} error={!!errors.expiryDate} helperText={errors.expiryDate} placeholder="MM/YY" required />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label={F.cvv}
            type={showCvv ? 'text' : 'password'}
            value={data.cvv}
            onChange={change('cvv')}
            error={!!errors.cvv}
            helperText={errors.cvv || CHECKOUT_TEXT.cvvHint}
            InputProps={{ endAdornment: <CvvAdornment show={showCvv} onToggle={() => setShowCvv((s) => !s)} /> }}
            required
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default CardFields;
