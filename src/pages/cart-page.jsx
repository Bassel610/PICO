import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  Divider,
  Alert,
  Stack,
  Breadcrumbs,
  Link,
} from '@mui/material';
import {
  ArrowBack,
  ShoppingCart,
  Lock,
  LocalShipping,
  NavigateNext,
} from '@mui/icons-material';
import { useMainContext } from '../Context/context';
import CartSummary from '../Component/CartSummary';

const CartPage = ({ onBack, onCheckout }) => {
  const { cart, cartTotal, cartCount, clearCart } = useMainContext();

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      clearCart();
    }
  };

  const handleContinueShopping = () => {
    onBack?.();
  };

  const handleProceedToCheckout = () => {
    onCheckout?.();
  };

  const shippingCost = cartTotal >= 50 ? 0 : 5.99;
  const tax = cartTotal * 0.08;
  const finalTotal = cartTotal + shippingCost + tax;

  return (
    <Box sx={{ py: { xs: 2, md: 4 }, minHeight: '100vh', backgroundColor: 'var(--color-background-light)' }}>
      <Container maxWidth="lg">
        {/* Breadcrumbs */}
        <Breadcrumbs
          separator={<NavigateNext fontSize="small" />}
          sx={{ mb: 3 }}
        >
          <Link
            component="button"
            variant="body2"
            onClick={handleContinueShopping}
            sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
          >
            <ArrowBack fontSize="small" />
            Continue Shopping
          </Link>
          <Typography variant="body2" color="text.primary">
            Shopping Cart
          </Typography>
        </Breadcrumbs>

        {/* Page Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
            Shopping Cart
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {cartCount > 0 
              ? `${cartCount} item${cartCount > 1 ? 's' : ''} in your cart`
              : 'Your cart is empty'
            }
          </Typography>
        </Box>

        {cartCount === 0 ? (
          /* Empty Cart State */
          <Paper sx={{ p: 6, textAlign: 'center', borderRadius: 3 }}>
            <ShoppingCart sx={{ fontSize: 80, color: 'var(--color-neutral-400)', mb: 2 }} />
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Your cart is empty
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              Looks like you have not added any items to your cart yet. 
              Start shopping to fill it up with fresh, organic produce!
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={handleContinueShopping}
              sx={{
                backgroundColor: 'var(--color-primary)',
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                textTransform: 'none',
              }}
            >
              Start Shopping
            </Button>
          </Paper>
        ) : (
          /* Cart with Items */
          <Grid container spacing={4}>
            {/* Cart Items */}
            <Grid item xs={12} lg={8}>
              <Paper sx={{ p: { xs: 2, md: 3 }, borderRadius: 3 }}>
                <CartSummary cart={cart} editable={true} />
                
                {/* Cart Actions */}
                <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid var(--color-border-light)' }}>
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <Button
                      variant="outlined"
                      size="large"
                      onClick={handleContinueShopping}
                      sx={{
                        borderColor: 'var(--color-neutral-400)',
                        color: 'var(--color-text-secondary)',
                        textTransform: 'none',
                        flex: 1,
                        '&:hover': {
                          borderColor: 'var(--color-primary)',
                          color: 'var(--color-primary)',
                        },
                      }}
                    >
                      Continue Shopping
                    </Button>
                    
                    <Button
                      variant="outlined"
                      size="large"
                      color="error"
                      onClick={handleClearCart}
                      sx={{
                        textTransform: 'none',
                        flex: 1,
                        '&:hover': {
                          backgroundColor: 'var(--color-error-light)',
                        },
                      }}
                    >
                      Clear Cart
                    </Button>
                  </Stack>
                </Box>
              </Paper>
            </Grid>

            {/* Order Summary */}
            <Grid item xs={12} lg={4}>
              <Paper sx={{ p: 3, borderRadius: 3, position: 'sticky', top: 100 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Order Summary
                </Typography>
                
                <Stack spacing={2} sx={{ mb: 3 }}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2">
                      Subtotal ({cartCount} items)
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      ${cartTotal.toFixed(2)}
                    </Typography>
                  </Stack>
                  
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2">Shipping</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {shippingCost === 0 ? (
                        <span style={{ color: 'var(--color-success)' }}>FREE</span>
                      ) : (
                        `$${shippingCost.toFixed(2)}`
                      )}
                    </Typography>
                  </Stack>
                  
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2">Estimated Tax</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      ${tax.toFixed(2)}
                    </Typography>
                  </Stack>
                  
                  <Divider />
                  
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Total
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                      ${finalTotal.toFixed(2)}
                    </Typography>
                  </Stack>
                </Stack>

                {/* Free Shipping Notice */}
                {cartTotal < 50 && (
                  <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
                    <Typography variant="body2">
                      Add <strong>${(50 - cartTotal).toFixed(2)}</strong> more for FREE shipping! 🚚
                    </Typography>
                  </Alert>
                )}

                {/* Checkout Button */}
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  onClick={handleProceedToCheckout}
                  startIcon={<Lock />}
                  sx={{
                    backgroundColor: 'var(--color-primary)',
                    color: 'white',
                    py: 1.5,
                    fontSize: '1rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    mb: 2,
                    '&:hover': {
                      backgroundColor: 'var(--color-primary-dark)',
                    },
                  }}
                >
                  Secure Checkout
                </Button>

                {/* Security Notice */}
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
                  <Lock sx={{ fontSize: 16, color: 'var(--color-success)' }} />
                  <Typography variant="caption" color="text.secondary">
                    Secure SSL encrypted checkout
                  </Typography>
                </Stack>

                {/* Shipping Info */}
                <Box sx={{ p: 2, backgroundColor: 'var(--color-background-light)', borderRadius: 2 }}>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                    <LocalShipping color="primary" />
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Shipping Information
                    </Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    • Free shipping on orders over $50
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    • Standard delivery: 5-7 business days
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    • Express delivery available at checkout
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        )}

        {/* Trust Indicators */}
        {cartCount > 0 && (
          <Box sx={{ mt: 6 }}>
            <Grid container spacing={3} justifyContent="center">
              <Grid item xs={12} sm={4} sx={{ textAlign: 'center' }}>
                <Lock sx={{ fontSize: 40, color: 'var(--color-success)', mb: 1 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                  Secure Checkout
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  SSL encrypted payment processing
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4} sx={{ textAlign: 'center' }}>
                <LocalShipping sx={{ fontSize: 40, color: 'var(--color-primary)', mb: 1 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                  Fast Delivery
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Fresh produce delivered quickly
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4} sx={{ textAlign: 'center' }}>
                <ShoppingCart sx={{ fontSize: 40, color: 'var(--color-secondary)', mb: 1 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                  Quality Guarantee
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Fresh or your money back
                </Typography>
              </Grid>
            </Grid>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default CartPage;
