import { LocalShipping, SpeedOutlined, ScheduleOutlined } from '@mui/icons-material';
import { CreditCard, AccountBalance, Payment, Apple, Google } from '@mui/icons-material';

export const COUNTRIES = [
  'United States', 'Canada', 'United Kingdom', 'Australia', 'Germany', 'France', 'Japan',
];

export const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
  'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
  'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan',
  'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
  'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina',
  'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island',
  'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont',
  'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming',
];

export const SHIPPING_METHODS = [
  { id: 'standard', name: 'Standard Shipping', description: '5-7 business days', price: 5.99, Icon: LocalShipping, popular: true, daysMin: 7, daysMax: 10 },
  { id: 'express', name: 'Express Shipping', description: '2-3 business days', price: 12.99, Icon: SpeedOutlined, daysMin: 3, daysMax: 5 },
  { id: 'overnight', name: 'Overnight Shipping', description: 'Next business day', price: 24.99, Icon: ScheduleOutlined, daysMin: 1, daysMax: 1 },
];

export const PAYMENT_METHODS = [
  { id: 'card', name: 'Credit/Debit Card', description: 'Visa, Mastercard, American Express', Icon: CreditCard, popular: true },
  { id: 'paypal', name: 'PayPal', description: 'Pay with your PayPal account', Icon: Payment },
  { id: 'apple', name: 'Apple Pay', description: 'Touch ID or Face ID required', Icon: Apple },
  { id: 'google', name: 'Google Pay', description: 'Pay with Google', Icon: Google },
  { id: 'bank', name: 'Bank Transfer', description: 'Direct bank account transfer', Icon: AccountBalance },
];

export const SHIPPING_INITIAL = {
  firstName: '', lastName: '', email: '', phone: '',
  address: '', apartment: '', city: '', state: '', zipCode: '',
  country: 'United States', addressType: 'home', shippingMethod: 'standard',
  saveAddress: false, specialInstructions: '',
};

export const PAYMENT_INITIAL = {
  paymentMethod: 'card', cardNumber: '', expiryDate: '', cvv: '',
  cardholderName: '', billingAddress: 'same',
  billingFirstName: '', billingLastName: '', billingAddress1: '',
  billingCity: '', billingState: '', billingZipCode: '',
  billingCountry: 'United States', savePaymentMethod: false,
};
