import { useState, useEffect } from 'react';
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
} from '@mui/material';
import {
  LocalShipping,
  SpeedOutlined,
  ScheduleOutlined,
  Home,
  Business,
} from '@mui/icons-material';

const ShippingForm = ({ data, onChange, user }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    addressType: 'home',
    shippingMethod: 'standard',
    saveAddress: false,
    specialInstructions: '',
    ...data,
  });

  const [errors, setErrors] = useState({});

  // Pre-fill with user data if available
  useEffect(() => {
    if (user && Object.keys(formData).every(key => !formData[key] || key === 'country')) {
      setFormData(prev => ({
        ...prev,
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        city: user.city || '',
        state: user.state || '',
        zipCode: user.zipCode || '',
      }));
    }
  }, [user]);

  const handleChange = (field, value) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      onChange(newData);
      return newData;
    });

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateField = (field, value) => {
    switch (field) {
      case 'email':
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Please enter a valid email address';
      case 'phone':
        return /^\+?[\d\s\-\(\)]{10,}$/.test(value) ? '' : 'Please enter a valid phone number';
      case 'zipCode':
        return /^\d{5}(-\d{4})?$/.test(value) ? '' : 'Please enter a valid ZIP code';
      default:
        return value.trim() ? '' : 'This field is required';
    }
  };

  const countries = [
    'United States',
    'Canada',
    'United Kingdom',
    'Australia',
    'Germany',
    'France',
    'Japan',
  ];

  const states = [
    'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
    'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
    'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
    'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
    'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
    'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
    'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon',
    'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
    'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
    'West Virginia', 'Wisconsin', 'Wyoming',
  ];

  const shippingMethods = [
    {
      id: 'standard',
      name: 'Standard Shipping',
      description: '5-7 business days',
      price: 5.99,
      icon: <LocalShipping />,
    },
    {
      id: 'express',
      name: 'Express Shipping',
      description: '2-3 business days',
      price: 12.99,
      icon: <SpeedOutlined />,
    },
    {
      id: 'overnight',
      name: 'Overnight Shipping',
      description: 'Next business day',
      price: 24.99,
      icon: <ScheduleOutlined />,
    },
  ];

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Shipping Information
      </Typography>

      {/* Contact Information */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Contact Information
        </Typography>
        
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="First Name"
              value={formData.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              error={!!errors.firstName}
              helperText={errors.firstName}
              required
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Last Name"
              value={formData.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
              error={!!errors.lastName}
              helperText={errors.lastName}
              required
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              error={!!errors.email}
              helperText={errors.email}
              required
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Phone Number"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              error={!!errors.phone}
              helperText={errors.phone}
              required
            />
          </Grid>
        </Grid>
      </Box>

      {/* Shipping Address */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Shipping Address
        </Typography>

        {/* Address Type */}
        <RadioGroup
          row
          value={formData.addressType}
          onChange={(e) => handleChange('addressType', e.target.value)}
          sx={{ mb: 2 }}
        >
          <FormControlLabel
            value="home"
            control={<Radio />}
            label={
              <Stack direction="row" alignItems="center" spacing={1}>
                <Home fontSize="small" />
                <span>Home</span>
              </Stack>
            }
          />
          <FormControlLabel
            value="business"
            control={<Radio />}
            label={
              <Stack direction="row" alignItems="center" spacing={1}>
                <Business fontSize="small" />
                <span>Business</span>
              </Stack>
            }
          />
        </RadioGroup>

        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Street Address"
              value={formData.address}
              onChange={(e) => handleChange('address', e.target.value)}
              error={!!errors.address}
              helperText={errors.address}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Apartment, suite, etc. (optional)"
              value={formData.apartment}
              onChange={(e) => handleChange('apartment', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="City"
              value={formData.city}
              onChange={(e) => handleChange('city', e.target.value)}
              error={!!errors.city}
              helperText={errors.city}
              required
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <FormControl fullWidth required>
              <InputLabel>State</InputLabel>
              <Select
                value={formData.state}
                label="State"
                onChange={(e) => handleChange('state', e.target.value)}
                error={!!errors.state}
              >
                {states.map((state) => (
                  <MenuItem key={state} value={state}>
                    {state}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              label="ZIP Code"
              value={formData.zipCode}
              onChange={(e) => handleChange('zipCode', e.target.value)}
              error={!!errors.zipCode}
              helperText={errors.zipCode}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <FormControl fullWidth>
              <InputLabel>Country</InputLabel>
              <Select
                value={formData.country}
                label="Country"
                onChange={(e) => handleChange('country', e.target.value)}
              >
                {countries.map((country) => (
                  <MenuItem key={country} value={country}>
                    {country}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Box>

      {/* Shipping Method */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Shipping Method
        </Typography>

        <RadioGroup
          value={formData.shippingMethod}
          onChange={(e) => handleChange('shippingMethod', e.target.value)}
        >
          <Stack spacing={2}>
            {shippingMethods.map((method) => (
              <Card
                key={method.id}
                sx={{
                  border: formData.shippingMethod === method.id 
                    ? '2px solid var(--color-primary)' 
                    : '1px solid var(--color-border-light)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: 'var(--color-primary)',
                  },
                }}
                onClick={() => handleChange('shippingMethod', method.id)}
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
                        <Box sx={{ textAlign: 'right' }}>
                          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                            ${method.price}
                          </Typography>
                          {method.id === 'standard' && (
                            <Chip label="Most Popular" size="small" color="primary" />
                          )}
                        </Box>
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

      {/* Special Instructions */}
      <Box sx={{ mb: 4 }}>
        <TextField
          fullWidth
          label="Special Delivery Instructions (optional)"
          multiline
          rows={3}
          value={formData.specialInstructions}
          onChange={(e) => handleChange('specialInstructions', e.target.value)}
          placeholder="e.g., Leave at front door, Ring doorbell, etc."
        />
      </Box>

      {/* Save Address Option */}
      {user && (
        <FormControlLabel
          control={
            <Checkbox
              checked={formData.saveAddress}
              onChange={(e) => handleChange('saveAddress', e.target.checked)}
            />
          }
          label="Save this address for future orders"
          sx={{ mb: 2 }}
        />
      )}

      {/* Delivery Estimate */}
      <Alert severity="info" sx={{ borderRadius: 2 }}>
        <Typography variant="body2">
          📦 Your order will be delivered between{' '}
          <strong>
            {new Date(Date.now() + (formData.shippingMethod === 'overnight' ? 1 : formData.shippingMethod === 'express' ? 3 : 7) * 24 * 60 * 60 * 1000).toLocaleDateString()}
          </strong>{' '}
          and{' '}
          <strong>
            {new Date(Date.now() + (formData.shippingMethod === 'overnight' ? 1 : formData.shippingMethod === 'express' ? 5 : 10) * 24 * 60 * 60 * 1000).toLocaleDateString()}
          </strong>
        </Typography>
      </Alert>
    </Box>
  );
};

export default ShippingForm;
