import Summary from '@/components/cart/Summary';
import ShippingForm from './ShippingForm';
import PaymentForm from './PaymentForm';
import OrderConfirmation from './OrderConfirmation';

const CheckoutStepBody = ({ step, cart, user, orderData, onSection, total }) => {
  if (step === 0) return <Summary cart={cart} />;
  if (step === 1) return <ShippingForm data={orderData.shipping} onChange={(d) => onSection('shipping', d)} user={user} />;
  if (step === 2) return <PaymentForm data={orderData.payment} onChange={(d) => onSection('payment', d)} total={total} shipping={orderData.shipping} />;
  if (step === 3) return <OrderConfirmation orderData={orderData} cart={cart} total={total} />;
  return null;
};

export default CheckoutStepBody;
