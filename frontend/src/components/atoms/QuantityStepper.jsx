import { IconButton, Stack, Typography } from '@mui/material';
import { Add, Remove } from '@mui/icons-material';

const BTN_SX = (size) => ({ border: '1px solid var(--color-border-light)', width: size, height: size });
const QTY_SX = (font) => ({ minWidth: 30, textAlign: 'center', fontWeight: 600, fontSize: font });

const QuantityStepper = ({ value, onChange, min = 1, max = 99, size = 28, fontSize = '0.9rem' }) => {
  const dec = () => onChange(value - 1);
  const inc = () => onChange(value + 1);
  return (
    <Stack direction="row" alignItems="center" spacing={1}>
      <IconButton size="small" onClick={dec} disabled={value <= min} sx={BTN_SX(size)}>
        <Remove fontSize="small" />
      </IconButton>
      <Typography sx={QTY_SX(fontSize)}>{value}</Typography>
      <IconButton size="small" onClick={inc} disabled={value >= max} sx={BTN_SX(size)}>
        <Add fontSize="small" />
      </IconButton>
    </Stack>
  );
};

export default QuantityStepper;
