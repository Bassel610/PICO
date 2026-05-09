import { CHECKOUT_TEXT } from '@/constants/checkout.text';

export const buildShareData = (orderId) => ({
  title: CHECKOUT_TEXT.confirmation.shareTitle,
  text: CHECKOUT_TEXT.confirmation.shareText(orderId),
  url: typeof window !== 'undefined' ? window.location.href : '',
});

export const shareOrder = (orderId) => {
  if (typeof navigator !== 'undefined' && navigator.share) {
    navigator.share(buildShareData(orderId));
  }
};

export const printPage = () => typeof window !== 'undefined' && window.print();

export const formatDeliveryDate = (date) =>
  date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
