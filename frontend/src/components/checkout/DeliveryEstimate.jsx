import { Alert, Typography } from '@mui/material';
import { SHIPPING_METHODS } from '@/constants/checkout.options';

const fmt = (days) => new Date(Date.now() + days * 86400000).toLocaleDateString();

const DeliveryEstimate = ({ method }) => {
  const m = SHIPPING_METHODS.find((s) => s.id === method) || SHIPPING_METHODS[0];
  return (
    <Alert severity="info" sx={{ borderRadius: 2 }}>
      <Typography variant="body2">
        Your order will be delivered between <strong>{fmt(m.daysMin)}</strong> and <strong>{fmt(m.daysMax)}</strong>
      </Typography>
    </Alert>
  );
};

export default DeliveryEstimate;
