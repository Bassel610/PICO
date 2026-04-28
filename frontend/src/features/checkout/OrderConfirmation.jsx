import {
  Box,
  Typography,
  Card,
  CardContent,
  Stack,
  Divider,
  Button,
  Alert,
  Chip,
  Avatar,
  Grid,
  Paper,
} from '@mui/material';
import {
  CheckCircle,
  Email,
  LocalShipping,
  Receipt,
  Download,
  Share,
  Home,
  Print,
} from '@mui/icons-material';

const OrderConfirmation = ({ orderData, cart, total }) => {
  const { orderId, shipping, payment } = orderData;

  const handleDownloadReceipt = () => {
    // Generate and download receipt
    if (import.meta.env.DEV) {
      console.log('Downloading receipt for order:', orderId);
    }
    // TODO: Implement actual receipt download
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  const handleShareOrder = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Pico Order',
        text: `I just placed an order with Pico! Order #${orderId}`,
        url: window.location.href,
      });
    }
  };

  const estimatedDelivery = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const orderTotal = total + (total >= 50 ? 0 : 5.99) + (total * 0.08);

  return (
    <Box>
      {/* Success Header */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <CheckCircle 
          sx={{ 
            fontSize: 80, 
            color: 'var(--color-success)', 
            mb: 2,
            animation: 'pulse 2s infinite',
            '@keyframes pulse': {
              '0%': { transform: 'scale(1)' },
              '50%': { transform: 'scale(1.05)' },
              '100%': { transform: 'scale(1)' },
            },
          }} 
        />
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, color: 'var(--color-success)' }}>
          Order Confirmed!
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
          Thank you for your order
        </Typography>
        <Chip
          label={`Order #${orderId}`}
          sx={{
            backgroundColor: 'var(--color-success)',
            color: 'white',
            fontWeight: 600,
            fontSize: '1rem',
            px: 2,
            py: 1,
          }}
        />
      </Box>

      {/* Confirmation Alert */}
      <Alert 
        severity="success" 
        icon={<Email />}
        sx={{ mb: 4, borderRadius: 2 }}
      >
        <Typography variant="body2">
          📧 A confirmation email has been sent to <strong>{shipping.email}</strong> with your order details and tracking information.
        </Typography>
      </Alert>

      <Grid container spacing={3}>
        {/* Order Details */}
        <Grid item xs={12} md={8}>
          {/* Order Items */}
          <Card sx={{ mb: 3, borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Order Items
              </Typography>
              <Stack spacing={2}>
                {cart.map((item) => (
                  <Box key={item.id}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar
                        src={item.image}
                        alt={item.name}
                        variant="rounded"
                        sx={{ width: 60, height: 60 }}
                      />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                          {item.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {item.category} • {item.weight}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Qty: {item.quantity} × ${item.price}
                        </Typography>
                      </Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </Typography>
                    </Stack>
                    <Divider sx={{ mt: 2 }} />
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>

          {/* Shipping Information */}
          <Card sx={{ mb: 3, borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Shipping Information
              </Typography>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                    Delivery Address
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {shipping.firstName} {shipping.lastName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {shipping.address}
                    {shipping.apartment && `, ${shipping.apartment}`}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {shipping.city}, {shipping.state} {shipping.zipCode}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {shipping.country}
                  </Typography>
                </Box>
                
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                    Estimated Delivery
                  </Typography>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <LocalShipping color="primary" />
                    <Typography variant="body2">
                      {estimatedDelivery.toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </Typography>
                  </Stack>
                </Box>

                {shipping.specialInstructions && (
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                      Special Instructions
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {shipping.specialInstructions}
                    </Typography>
                  </Box>
                )}
              </Stack>
            </CardContent>
          </Card>

          {/* Payment Information */}
          <Card sx={{ borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Payment Information
              </Typography>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                    Payment Method
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {payment.paymentMethod === 'card' && `Card ending in ****${payment.cardNumber?.slice(-4)}`}
                    {payment.paymentMethod === 'paypal' && 'PayPal'}
                    {payment.paymentMethod === 'apple' && 'Apple Pay'}
                    {payment.paymentMethod === 'google' && 'Google Pay'}
                    {payment.paymentMethod === 'bank' && 'Bank Transfer'}
                  </Typography>
                </Box>
                
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                    Billing Address
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {payment.billingAddress === 'same' 
                      ? 'Same as shipping address'
                      : `${payment.billingFirstName} ${payment.billingLastName}, ${payment.billingAddress1}, ${payment.billingCity}, ${payment.billingState} ${payment.billingZipCode}`
                    }
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Order Summary Sidebar */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 2, position: 'sticky', top: 100 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Order Summary
            </Typography>
            
            <Stack spacing={1} sx={{ mb: 3 }}>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2">Subtotal</Typography>
                <Typography variant="body2">${total.toFixed(2)}</Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2">Shipping</Typography>
                <Typography variant="body2">
                  {total >= 50 ? 'FREE' : '$5.99'}
                </Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2">Tax</Typography>
                <Typography variant="body2">${(total * 0.08).toFixed(2)}</Typography>
              </Stack>
              <Divider />
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Total Paid
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                  ${orderTotal.toFixed(2)}
                </Typography>
              </Stack>
            </Stack>

            {/* Action Buttons */}
            <Stack spacing={2}>
              <Button
                variant="contained"
                fullWidth
                startIcon={<Receipt />}
                onClick={handleDownloadReceipt}
                sx={{
                  backgroundColor: 'var(--color-primary)',
                  textTransform: 'none',
                }}
              >
                Download Receipt
              </Button>
              
              <Button
                variant="outlined"
                fullWidth
                startIcon={<Print />}
                onClick={handlePrintReceipt}
                sx={{ textTransform: 'none' }}
              >
                Print Receipt
              </Button>
              
              <Button
                variant="outlined"
                fullWidth
                startIcon={<Share />}
                onClick={handleShareOrder}
                sx={{ textTransform: 'none' }}
              >
                Share Order
              </Button>
            </Stack>

            {/* Next Steps */}
            <Box sx={{ mt: 4, p: 2, backgroundColor: 'var(--color-background-light)', borderRadius: 2 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                What's Next?
              </Typography>
              <Stack spacing={1}>
                <Typography variant="body2" color="text.secondary">
                  • You'll receive tracking info via email
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  • Your order will be prepared within 24 hours
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  • Delivery between {estimatedDelivery.toLocaleDateString()}
                </Typography>
              </Stack>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Continue Shopping */}
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Button
          variant="contained"
          size="large"
          startIcon={<Home />}
          sx={{
            backgroundColor: 'var(--color-primary)',
            px: 4,
            py: 1.5,
            fontSize: '1rem',
            textTransform: 'none',
          }}
        >
          Continue Shopping
        </Button>
      </Box>
    </Box>
  );
};

export default OrderConfirmation;
