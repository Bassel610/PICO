import { Paper, Stack, Typography, Button, CircularProgress, Box } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import SectionTitle from '@/atoms/SectionTitle';
import CartTotalsTable from '@/atoms/CartTotalsTable';
import { PAGES_TEXT } from '@/constants/pages.text';

const PAPER_SX = { p: { xs: 2, md: 3 }, borderRadius: 3, position: 'sticky', top: 100 };
const BTN_SX = {
  backgroundColor: 'var(--color-primary)', color: 'white',
  py: 1.5, fontSize: '1rem', fontWeight: 600, textTransform: 'none',
  '&:hover': { backgroundColor: 'var(--color-primary-dark)' },
};

const CheckoutSidebar = ({ totals, activeStep, loading, canProceed, onNext }) => (
  <Paper sx={PAPER_SX}>
    <SectionTitle sx={{ mb: 2 }}>{PAGES_TEXT.checkout.summaryTitle}</SectionTitle>
    <Box sx={{ mb: 2 }}>
      <CartTotalsTable totals={totals} />
    </Box>
    {activeStep < 3 && (
      <Button
        variant="contained"
        fullWidth
        size="large"
        onClick={onNext}
        disabled={!canProceed || loading}
        endIcon={loading ? <CircularProgress size={20} /> : <ArrowForward />}
        sx={BTN_SX}
      >
        {activeStep === 2 ? PAGES_TEXT.checkout.placeOrder : PAGES_TEXT.checkout.continue}
      </Button>
    )}
  </Paper>
);

export default CheckoutSidebar;
