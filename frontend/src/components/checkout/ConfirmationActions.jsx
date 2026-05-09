import { Stack, Button } from '@mui/material';
import { Receipt, Print, Share } from '@mui/icons-material';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';

const PRIMARY_SX = { backgroundColor: 'var(--color-primary)', textTransform: 'none' };

const ConfirmationActions = ({ onDownload, onPrint, onShare }) => (
  <Stack spacing={2}>
    <Button variant="contained" fullWidth startIcon={<Receipt />} onClick={onDownload} sx={PRIMARY_SX}>
      {CHECKOUT_TEXT.confirmation.download}
    </Button>
    <Button variant="outlined" fullWidth startIcon={<Print />} onClick={onPrint} sx={{ textTransform: 'none' }}>
      {CHECKOUT_TEXT.confirmation.print}
    </Button>
    <Button variant="outlined" fullWidth startIcon={<Share />} onClick={onShare} sx={{ textTransform: 'none' }}>
      {CHECKOUT_TEXT.confirmation.share}
    </Button>
  </Stack>
);

export default ConfirmationActions;
