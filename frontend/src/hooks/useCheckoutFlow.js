import { useState } from 'react';
import { createOrder } from '@/api/orders.api';
import { useMainContext } from '@/store/MainContext';
import { cartTotals } from '@/lib/cart.calc';
import { validateShipping, buildOrderPayload } from '@/lib/checkout-flow';

export function useCheckoutFlow() {
  const { cart, user, clearCart, savePaymentDetails, addOrder } = useMainContext();
  const totals = cartTotals(cart);
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderData, setOrderData] = useState({ shipping: {}, payment: {}, orderId: null });

  const updateSection = (section, data) =>
    setOrderData((prev) => ({ ...prev, [section]: { ...prev[section], ...data } }));

  const processPayment = async () => {
    await new Promise((r) => setTimeout(r, 600));
    const saved = await createOrder(buildOrderPayload({ user, cart, totals, orderData }));
    addOrder(saved);
    if (orderData.payment.savePaymentInfo) savePaymentDetails(orderData.payment);
    setOrderData((prev) => ({ ...prev, orderId: saved.id, order: saved }));
    setActiveStep(3);
    setTimeout(() => clearCart(), 1000);
  };

  const next = async () => {
    setError(''); setLoading(true);
    try {
      if (activeStep === 0) setActiveStep(1);
      else if (activeStep === 1) {
        const err = validateShipping(orderData.shipping);
        if (err) { setError(err); return; }
        setActiveStep(2);
      } else if (activeStep === 2) await processPayment();
    } catch (e) {
      setError(e.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const back = (onExit) => () => {
    if (activeStep === 0) onExit?.();
    else setActiveStep(activeStep - 1);
    setError('');
  };

  const canProceed = () => {
    if (activeStep === 0) return totals.count > 0;
    if (activeStep === 1) return Object.keys(orderData.shipping).length > 0;
    if (activeStep === 2) return Object.keys(orderData.payment).length > 0;
    return false;
  };

  return { activeStep, loading, error, orderData, totals, updateSection, next, back, canProceed };
}
