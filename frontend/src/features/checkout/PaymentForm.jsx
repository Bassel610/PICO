import { useState, useEffect } from 'react';
import { useMainContext } from '@/store/MainContext';
import {
  Box,
  Typography,
  TextField,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Card,
  CardContent,
  Radio,
  RadioGroup,
  Stack,
  Chip,
  Alert,
  InputAdornment,
  IconButton,
} from '@mui/material';
import {
  CreditCard,
  AccountBalance,
  Payment,
  Apple,
  Google,
  Security,
  Visibility,
  VisibilityOff,
} from '@mui/icons-material';

const PaymentForm = ({ data, onChange, total, shipping }) => {
  const { savedPaymentDetails, savePaymentDetails } = useMainContext();
  
  const [formData, setFormData] = useState({
    paymentMethod: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    billingAddress: 'same',
    billingFirstName: '',
    billingLastName: '',
    billingAddress1: '',
    billingCity: '',
    billingState: '',
    billingZipCode: '',
    billingCountry: 'United States',
    savePaymentMethod: false,
    ...data,
  });

  const [showCvv, setShowCvv] = useState(false);
  const [errors, setErrors] = useState({});

  // Load saved payment details on mount
  useEffect(() => {
    if (savedPaymentDetails && !data.cardholderName) {
      setFormData(prev => ({
        ...prev,
        cardholderName: savedPaymentDetails.cardholderName || '',
        billingAddress: savedPaymentDetails.billingAddress || 'same',
        billingFirstName: savedPaymentDetails.billingFirstName || '',
        billingLastName: savedPaymentDetails.billingLastName || '',
        billingAddress1: savedPaymentDetails.billingAddress1 || '',
        billingCity: savedPaymentDetails.billingCity || '',
        billingState: savedPaymentDetails.billingState || '',
        billingZipCode: savedPaymentDetails.billingZipCode || '',
        billingCountry: savedPaymentDetails.billingCountry || 'United States',
      }));
    }
  }, [savedPaymentDetails, data.cardholderName]);

  const handleChange = (field, value) => {
    let processedValue = value;

    // Format card number
    if (field === 'cardNumber') {
      processedValue = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
      if (processedValue.length > 19) processedValue = processedValue.slice(0, 19);
    }

    // Format expiry date
    if (field === 'expiryDate') {
      processedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
      if (processedValue.length > 5) processedValue = processedValue.slice(0, 5);
    }

    // Format CVV
    if (field === 'cvv') {
      processedValue = value.replace(/\D/g, '').slice(0, 4);
    }

    setFormData(prev => {
      const newData = { ...prev, [field]: processedValue };
      onChange(newData);
      return newData;
    });

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const getCardType = (number) => {
    const cleanNumber = number.replace(/\s/g, '');
    if (cleanNumber.startsWith('4')) return 'visa';
    if (cleanNumber.startsWith('5') || cleanNumber.startsWith('2')) return 'mastercard';
    if (cleanNumber.startsWith('3')) return 'amex';
    if (cleanNumber.startsWith('6')) return 'discover';
    return 'unknown';
  };

  const paymentMethods = [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      description: 'Visa, Mastercard, American Express',
      icon: <CreditCard />,
    },
    {
      id: 'paypal',
      name: 'PayPal',
      description: 'Pay with your PayPal account',
      icon: <Payment />,
    },
    {
      id: 'apple',
      name: 'Apple Pay',
      description: 'Touch ID or Face ID required',
      icon: <Apple />,
    },
    {
      id: 'google',
      name: 'Google Pay',
      description: 'Pay with Google',
      icon: <Google />,
    },
    {
      id: 'bank',
      name: 'Bank Transfer',
      description: 'Direct bank account transfer',
      icon: <AccountBalance />,
    },
  ];

  const months = Array.from({ length: 12 }, (_, i) => {
    const month = (i + 1).toString().padStart(2, '0');
    return { value: month, label: month };
  });

  const years = Array.from({ length: 10 }, (_, i) => {
    const year = new Date().getFullYear() + i;
    return { value: year.toString(), label: year.toString() };
  });

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Payment Information
      </Typography>

      {/* Security Notice */}
      <Alert 
        severity="info" 
        icon={<Security />}
        sx={{ mb: 3, borderRadius: 2 }}
      >
        <Typography variant="body2">
          🔒 Your payment information is encrypted and secure. We never store your card details.
        </Typography>
      </Alert>

      {/* Payment Method Selection */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Choose Payment Method
        </Typography>

        <RadioGroup
          value={formData.paymentMethod}
          onChange={(e) => handleChange('paymentMethod', e.target.value)}
        >
          <Stack spacing={2}>
            {paymentMethods.map((method) => (
              <Card
                key={method.id}
                sx={{
                  border: formData.paymentMethod === method.id 
                    ? '2px solid var(--color-primary)' 
                    : '1px solid var(--color-border-light)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: 'var(--color-primary)',
                  },
                }}
                onClick={() => handleChange('paymentMethod', method.id)}
              >
                <CardContent sx={{ p: 2 }}>
                  <FormControlLabel
                    value={method.id}
                    control={<Radio />}
                    label={
                      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ width: '100%', ml: 1 }}>
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Box sx={{ color: 'var(--color-primary)' }}>
                            {method.icon}
                          </Box>
                          <Box>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                              {method.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {method.description}
                            </Typography>
                          </Box>
                        </Stack>
                        {method.id === 'card' && (
                          <Chip label="Most Popular" size="small" color="primary" />
                        )}
                      </Stack>
                    }
                    sx={{ m: 0, width: '100%' }}
                  />
                </CardContent>
              </Card>
            ))}
          </Stack>
        </RadioGroup>
      </Box>

      {/* Card Payment Form */}
      {formData.paymentMethod === 'card' && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Card Information
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Cardholder Name"
                value={formData.cardholderName}
                onChange={(e) => handleChange('cardholderName', e.target.value)}
                error={!!errors.cardholderName}
                helperText={errors.cardholderName}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Card Number"
                value={formData.cardNumber}
                onChange={(e) => handleChange('cardNumber', e.target.value)}
                error={!!errors.cardNumber}
                helperText={errors.cardNumber}
                placeholder="1234 5678 9012 3456"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        {['visa', 'mastercard', 'amex', 'discover'].map((type) => (
                          <Box
                            key={type}
                            sx={{
                              width: 24,
                              height: 16,
                              borderRadius: 1,
                              backgroundColor: getCardType(formData.cardNumber) === type 
                                ? 'var(--color-primary)' 
                                : 'var(--color-neutral-300)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '0.6rem',
                              color: 'white',
                              fontWeight: 600,
                            }}
                          >
                            {type.slice(0, 1).toUpperCase()}
                          </Box>
                        ))}
                      </Box>
                    </InputAdornment>
                  ),
                }}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Expiry Date"
                value={formData.expiryDate}
                onChange={(e) => handleChange('expiryDate', e.target.value)}
                error={!!errors.expiryDate}
                helperText={errors.expiryDate}
                placeholder="MM/YY"
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="CVV"
                type={showCvv ? 'text' : 'password'}
                value={formData.cvv}
                onChange={(e) => handleChange('cvv', e.target.value)}
                error={!!errors.cvv}
                helperText={errors.cvv || 'Security code on back of card'}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowCvv(!showCvv)}
                        edge="end"
                        size="small"
                      >
                        {showCvv ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                required
              />
            </Grid>
          </Grid>
        </Box>
      )}

      {/* Alternative Payment Methods */}
      {formData.paymentMethod === 'paypal' && (
        <Alert severity="info" sx={{ mb: 4, borderRadius: 2 }}>
          <Typography variant="body2">
            You will be redirected to PayPal to complete your payment securely.
          </Typography>
        </Alert>
      )}

      {formData.paymentMethod === 'apple' && (
        <Alert severity="info" sx={{ mb: 4, borderRadius: 2 }}>
          <Typography variant="body2">
            Use Touch ID or Face ID to pay with Apple Pay. Your card information is never shared.
          </Typography>
        </Alert>
      )}

      {formData.paymentMethod === 'google' && (
        <Alert severity="info" sx={{ mb: 4, borderRadius: 2 }}>
          <Typography variant="body2">
            Pay quickly and securely with Google Pay using your saved payment methods.
          </Typography>
        </Alert>
      )}

      {formData.paymentMethod === 'bank' && (
        <Alert severity="warning" sx={{ mb: 4, borderRadius: 2 }}>
          <Typography variant="body2">
            Bank transfer orders may take 3-5 business days to process. You will receive payment instructions via email.
          </Typography>
        </Alert>
      )}

      {/* Billing Address */}
      {formData.paymentMethod === 'card' && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Billing Address
          </Typography>

          <RadioGroup
            value={formData.billingAddress}
            onChange={(e) => handleChange('billingAddress', e.target.value)}
            sx={{ mb: 2 }}
          >
            <FormControlLabel
              value="same"
              control={<Radio />}
              label="Same as shipping address"
            />
            <FormControlLabel
              value="different"
              control={<Radio />}
              label="Use a different billing address"
            />
          </RadioGroup>

          {formData.billingAddress === 'different' && (
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="First Name"
                  value={formData.billingFirstName}
                  onChange={(e) => handleChange('billingFirstName', e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Last Name"
                  value={formData.billingLastName}
                  onChange={(e) => handleChange('billingLastName', e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Address"
                  value={formData.billingAddress1}
                  onChange={(e) => handleChange('billingAddress1', e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="City"
                  value={formData.billingCity}
                  onChange={(e) => handleChange('billingCity', e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="State"
                  value={formData.billingState}
                  onChange={(e) => handleChange('billingState', e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="ZIP Code"
                  value={formData.billingZipCode}
                  onChange={(e) => handleChange('billingZipCode', e.target.value)}
                  required
                />
              </Grid>
            </Grid>
          )}
        </Box>
      )}

      {/* Save Payment Method */}
      <FormControlLabel
        control={
          <Checkbox
            checked={formData.savePaymentMethod}
            onChange={(e) => handleChange('savePaymentMethod', e.target.checked)}
          />
        }
        label="Save this payment method for future orders"
        sx={{ mb: 3 }}
      />

      {/* Order Total Summary */}
      <Card sx={{ backgroundColor: 'var(--color-background-light)', borderRadius: 2 }}>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Order Total
          </Typography>
          <Stack spacing={1}>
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
            <Stack direction="row" justifyContent="space-between" sx={{ pt: 1, borderTop: '1px solid var(--color-border-light)' }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Total
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                ${(total + (total >= 50 ? 0 : 5.99) + (total * 0.08)).toFixed(2)}
              </Typography>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default PaymentForm;
