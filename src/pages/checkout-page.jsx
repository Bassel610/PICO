import { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Button,
  Divider,
  Alert,
  CircularProgress,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  ShoppingCart,
  LocalShipping,
  Payment,
  CheckCircle,
  ArrowBack,
  ArrowForward,
} from '@mui/icons-material';
import { useMainContext } from '../Context/context';
import CartSummary from '../Component/CartSummary';
import ShippingForm from '../Component/ShippingForm';
import PaymentForm from '../Component/PaymentForm';
import OrderConfirmation from '../Component/OrderConfirmation';
import OrderService from '../services/orderService';
import PaymentAnalyticsService from '../services/paymentAnalyticsService';

const CheckoutPage = ({ onBack }) => {
  const { cart, cartTotal, cartCount, user, clearCart, savePaymentDetails, addOrder } = useMainContext();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderData, setOrderData] = useState({
    shipping: {},
    payment: {},
    orderId: null,
  });

  const steps = [
    { label: 'Cart Review', icon: <ShoppingCart /> },
    { label: 'Shipping', icon: <LocalShipping /> },
    { label: 'Payment', icon: <Payment /> },
    { label: 'Confirmation', icon: <CheckCircle /> },
  ];

  // Redirect if cart is empty
  useEffect(() => {
    if (cartCount === 0 && activeStep === 0) {
      // Could redirect to products page
      console.log('Cart is empty, should redirect');
    }
  }, [cartCount, activeStep]);

  const handleNext = async () => {
    setError('');
    setLoading(true);

    try {
      if (activeStep === 0) {
        // Cart review - just proceed
        setActiveStep(1);
      } else if (activeStep === 1) {
        // Validate shipping form
        if (validateShipping()) {
          setActiveStep(2);
        }
      } else if (activeStep === 2) {
        // Process payment
        await processPayment();
      }
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (activeStep === 0) {
      onBack?.();
    } else {
      setActiveStep(activeStep - 1);
    }
    setError('');
  };

  const validateShipping = () => {
    const { shipping } = orderData;
    const required = ['firstName', 'lastName', 'address', 'city', 'zipCode', 'country'];
    
    for (const field of required) {
      if (!shipping[field]?.trim()) {
        setError(`Please fill in ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
        return false;
      }
    }
    return true;
  };

  const processPayment = async () => {
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Calculate order totals
    const shippingCost = cartTotal >= 50 ? 0 : 5.99;
    const tax = cartTotal * 0.08;
    const total = cartTotal + shippingCost + tax;

    // Create order data
    const newOrder = {
      userId: user?.id || 'guest',
      cart: cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
      shipping: orderData.shipping,
      payment: {
        method: orderData.payment.paymentMethod || 'card',
        timestamp: Date.now(),
        processedAt: new Date().toISOString(),
        // Don't store sensitive payment info
      },
      subtotal: cartTotal,
      shippingCost,
      tax,
      total,
    };

    // Save order using OrderService
    const savedOrder = await OrderService.createOrder(newOrder);
    
    // Record payment analytics
    PaymentAnalyticsService.recordPayment({
      orderId: savedOrder.id,
      userId: user?.id || 'guest',
      amount: total,
      subtotal: cartTotal,
      tax: tax,
      shipping: shippingCost,
      method: orderData.payment.paymentMethod || 'card',
      status: 'completed',
      cardType: orderData.payment.cardType,
      cardLast4: orderData.payment.cardNumber ? orderData.payment.cardNumber.replace(/\s/g, '').slice(-4) : '',
      billingAddress: {
        firstName: orderData.payment.billingFirstName,
        lastName: orderData.payment.billingLastName,
        address: orderData.payment.billingAddress1,
        city: orderData.payment.billingCity,
        state: orderData.payment.billingState,
        zipCode: orderData.payment.billingZipCode,
        country: orderData.payment.billingCountry,
      },
      items: cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
    });
    
    // Save to context for immediate access
    addOrder(savedOrder);

    // Save payment details if requested (without sensitive data)
    if (orderData.payment.savePaymentInfo) {
      savePaymentDetails(orderData.payment);
    }
    
    setOrderData(prev => ({ ...prev, orderId: savedOrder.id, order: savedOrder }));
    setActiveStep(3);
    
    // Clear cart after successful payment
    setTimeout(() => {
      clearCart();
    }, 1000);
  };

  const updateOrderData = (section, data) => {
    setOrderData(prev => ({
      ...prev,
      [section]: { ...prev[section], ...data }
    }));
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return <CartSummary cart={cart} />;
      case 1:
        return (
          <ShippingForm
            data={orderData.shipping}
            onChange={(data) => updateOrderData('shipping', data)}
            user={user}
          />
        );
      case 2:
        return (
          <PaymentForm
            data={orderData.payment}
            onChange={(data) => updateOrderData('payment', data)}
            total={cartTotal}
            shipping={orderData.shipping}
          />
        );
      case 3:
        return (
          <OrderConfirmation
            orderData={orderData}
            cart={cart}
            total={cartTotal}
          />
        );
      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (activeStep) {
      case 0:
        return cartCount > 0;
      case 1:
        return Object.keys(orderData.shipping).length > 0;
      case 2:
        return Object.keys(orderData.payment).length > 0;
      default:
        return false;
    }
  };

  if (cartCount === 0 && activeStep < 3) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="info" sx={{ borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom>
            Your cart is empty
          </Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Add some products to your cart before proceeding to checkout.
          </Typography>
          <Button variant="contained" onClick={onBack}>
            Continue Shopping
          </Button>
        </Alert>
      </Container>
    );
  }

  return (
    <Box sx={{ py: { xs: 2, md: 4 }, minHeight: '100vh', backgroundColor: 'var(--color-background-light)' }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Button
            startIcon={<ArrowBack />}
            onClick={handleBack}
            sx={{ mb: 2, textTransform: 'none' }}
          >
            {activeStep === 0 ? 'Back to Shopping' : 'Previous Step'}
          </Button>
          
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
            Checkout
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Complete your order in {steps.length} easy steps
          </Typography>
        </Box>

        {/* Stepper */}
        <Paper sx={{ p: { xs: 2, md: 3 }, mb: 3, borderRadius: 3 }}>
          <Stepper 
            activeStep={activeStep} 
            alternativeLabel={!isMobile}
            orientation={isMobile ? 'vertical' : 'horizontal'}
          >
            {steps.map((step, index) => (
              <Step key={step.label}>
                <StepLabel
                  StepIconComponent={({ active, completed }) => (
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: completed 
                          ? 'var(--color-success)' 
                          : active 
                            ? 'var(--color-primary)' 
                            : 'var(--color-neutral-300)',
                        color: 'white',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      {step.icon}
                    </Box>
                  )}
                >
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    {step.label}
                  </Typography>
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </Paper>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {/* Step Content */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: { xs: 2, md: 3 }, borderRadius: 3 }}>
              {getStepContent(activeStep)}
            </Paper>
          </Grid>

          {/* Order Summary Sidebar */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, position: 'sticky', top: 100 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Order Summary
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Items ({cartCount})</Typography>
                  <Typography variant="body2">${cartTotal.toFixed(2)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Shipping</Typography>
                  <Typography variant="body2">
                    {cartTotal >= 50 ? 'FREE' : '$5.99'}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Tax</Typography>
                  <Typography variant="body2">${(cartTotal * 0.08).toFixed(2)}</Typography>
                </Box>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Total
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                    ${(cartTotal + (cartTotal >= 50 ? 0 : 5.99) + (cartTotal * 0.08)).toFixed(2)}
                  </Typography>
                </Box>
              </Box>

              {activeStep < 3 && (
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  onClick={handleNext}
                  disabled={!canProceed() || loading}
                  endIcon={loading ? <CircularProgress size={20} /> : <ArrowForward />}
                  sx={{
                    backgroundColor: 'var(--color-primary)',
                    color: 'white',
                    py: 1.5,
                    fontSize: '1rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    '&:hover': {
                      backgroundColor: 'var(--color-primary-dark)',
                    },
                  }}
                >
                  {activeStep === 2 ? 'Place Order' : 'Continue'}
                </Button>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default CheckoutPage;
