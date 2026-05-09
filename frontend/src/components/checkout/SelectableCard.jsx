import { Card, CardContent, FormControlLabel, Radio, Stack, Box, Typography, Chip } from '@mui/material';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';

const cardSx = (selected) => ({
  border: selected ? '2px solid var(--color-primary)' : '1px solid var(--color-border-light)',
  cursor: 'pointer', transition: 'all 0.3s ease',
  '&:hover': { borderColor: 'var(--color-primary)' },
});

const SelectableCard = ({ value, selected, onSelect, Icon, name, description, popular, trailing }) => (
  <Card sx={cardSx(selected)} onClick={() => onSelect(value)}>
    <CardContent sx={{ p: 2 }}>
      <FormControlLabel
        value={value}
        control={<Radio />}
        label={
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ width: '100%', ml: 1 }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              <Box sx={{ color: 'var(--color-primary)' }}><Icon /></Box>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{name}</Typography>
                <Typography variant="body2" color="text.secondary">{description}</Typography>
              </Box>
            </Stack>
            <Box sx={{ textAlign: 'right' }}>
              {trailing}
              {popular && <Chip label={CHECKOUT_TEXT.mostPopular} size="small" color="primary" />}
            </Box>
          </Stack>
        }
        sx={{ m: 0, width: '100%' }}
      />
    </CardContent>
  </Card>
);

export default SelectableCard;
