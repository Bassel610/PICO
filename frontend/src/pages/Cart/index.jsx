import { useState } from 'react';
import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import { useMainContext } from '@/store/MainContext';
import { cartTotals } from '@/lib/cart.calc';
import { PAGES_TEXT } from '@/constants/pages.text';
import ConfirmDialog from '@/atoms/ConfirmDialog';
import Summary from '@/components/cart/Summary';
import Breadcrumbs from './parts/Breadcrumbs';
import PageEmpty from './parts/PageEmpty';
import PageActions from './parts/PageActions';
import OrderSummary from './parts/OrderSummary';
import TrustGrid from './parts/TrustGrid';

const PAGE_SX = { py: { xs: 2, md: 4 }, minHeight: '100vh', backgroundColor: 'var(--color-background-light)' };

const Cart = ({ onBack, onCheckout }) => {
  const { cart, clearCart } = useMainContext();
  const totals = cartTotals(cart);
  const [confirming, setConfirming] = useState(false);

  const onConfirmClear = () => { clearCart(); setConfirming(false); };

  return (
    <Box sx={PAGE_SX}>
      <Container maxWidth="lg">
        <Breadcrumbs onBack={onBack} />
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: "1.75rem", sm: "2.25rem", md: "3rem" } }}>{PAGES_TEXT.cart.pageTitle}</Typography>
          <Typography variant="body1" color="text.secondary">
            {totals.count > 0 ? PAGES_TEXT.cart.itemsLabel(totals.count) : 'Your cart is empty'}
          </Typography>
        </Box>
        {totals.count === 0 ? (
          <PageEmpty onStart={onBack} />
        ) : (
          <Grid container spacing={4}>
            <Grid item xs={12} lg={8}>
              <Paper sx={{ p: { xs: 2, md: 3 }, borderRadius: 3 }}>
                <Summary cart={cart} editable />
                <PageActions onContinue={onBack} onClear={() => setConfirming(true)} />
              </Paper>
            </Grid>
            <Grid item xs={12} lg={4}>
              <OrderSummary totals={totals} onCheckout={onCheckout} />
            </Grid>
          </Grid>
        )}
        {totals.count > 0 && <TrustGrid />}
        <ConfirmDialog
          open={confirming}
          onClose={() => setConfirming(false)}
          onConfirm={onConfirmClear}
          severity="error"
          title={PAGES_TEXT.cart.confirmClearTitle}
          message={PAGES_TEXT.cart.confirmClear}
          confirmLabel={PAGES_TEXT.cart.confirmClearAction}
        />
      </Container>
    </Box>
  );
};

export default Cart;
