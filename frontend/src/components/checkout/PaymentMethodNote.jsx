import { Alert, Typography } from '@mui/material';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';

const NOTES = {
  paypal: { severity: 'info', text: CHECKOUT_TEXT.paypalNote },
  apple: { severity: 'info', text: CHECKOUT_TEXT.appleNote },
  google: { severity: 'info', text: CHECKOUT_TEXT.googleNote },
  bank: { severity: 'warning', text: CHECKOUT_TEXT.bankNote },
};

const PaymentMethodNote = ({ method }) => {
  const note = NOTES[method];
  if (!note) return null;
  return (
    <Alert severity={note.severity} sx={{ mb: 4, borderRadius: 2 }}>
      <Typography variant="body2">{note.text}</Typography>
    </Alert>
  );
};

export default PaymentMethodNote;
