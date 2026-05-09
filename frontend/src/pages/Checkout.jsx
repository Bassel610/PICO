import { Box, Container, Grid, Paper, Typography, Button, Alert, useTheme, useMediaQuery } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useMainContext } from '@/store/MainContext';
import { useCheckoutFlow } from '@/hooks/useCheckoutFlow';
import { PAGES_TEXT, CHECKOUT_STEPS } from '@/constants/pages.text';
import ErrorAlert from '@/atoms/ErrorAlert';
import CheckoutStepper from '@/components/checkout/CheckoutStepper';
import CheckoutStepBody from '@/components/checkout/CheckoutStepBody';
import CheckoutSidebar from '@/components/checkout/CheckoutSidebar';

const PAGE_SX = { py: { xs: 2, md: 4 }, minHeight: '100vh', backgroundColor: 'var(--color-background-light)' };

const Checkout = ({ onBack }) => {
  const { cart, user } = useMainContext();
  const isMobile = useMediaQuery(useTheme().breakpoints.down('md'));
  const flow = useCheckoutFlow();

  if (flow.totals.count === 0 && flow.activeStep < 3) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="info" sx={{ borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom>{PAGES_TEXT.checkout.cartEmptyTitle}</Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>{PAGES_TEXT.checkout.cartEmptyBody}</Typography>
          <Button variant="contained" onClick={onBack}>{PAGES_TEXT.cart.continueShopping}</Button>
        </Alert>
      </Container>
    );
  }

  return (
    <Box sx={PAGE_SX}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          <Button startIcon={<ArrowBack />} onClick={flow.back(onBack)} sx={{ mb: 2, textTransform: 'none' }}>
            {flow.activeStep === 0 ? PAGES_TEXT.checkout.backToShopping : PAGES_TEXT.checkout.previousStep}
          </Button>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: "1.75rem", sm: "2.25rem", md: "3rem" } }}>{PAGES_TEXT.checkout.pageTitle}</Typography>
          <Typography variant="body1" color="text.secondary">{PAGES_TEXT.checkout.pageSubtitle(CHECKOUT_STEPS.length)}</Typography>
        </Box>
        <CheckoutStepper active={flow.activeStep} isMobile={isMobile} />
        <ErrorAlert>{flow.error}</ErrorAlert>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: { xs: 2, md: 3 }, borderRadius: 3 }}>
              <CheckoutStepBody
                step={flow.activeStep}
                cart={cart}
                user={user}
                orderData={flow.orderData}
                onSection={flow.updateSection}
                total={flow.totals.subtotal}
              />
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <CheckoutSidebar
              totals={flow.totals}
              activeStep={flow.activeStep}
              loading={flow.loading}
              canProceed={flow.canProceed()}
              onNext={flow.next}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Checkout;
