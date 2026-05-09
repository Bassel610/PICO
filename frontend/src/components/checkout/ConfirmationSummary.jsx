import { Paper } from '@mui/material';
import SectionTitle from '@/atoms/SectionTitle';
import CartTotalsTable from '@/atoms/CartTotalsTable';
import { CART_TEXT } from '@/constants/cart.text';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';
import ConfirmationActions from './ConfirmationActions';
import NextStepsBox from './NextStepsBox';

const PAPER_SX = { p: 3, borderRadius: 2, position: 'sticky', top: 100 };

const ConfirmationSummary = ({ totals, deliveryDate, onDownload, onPrint, onShare }) => {
  const totalsForTable = { ...totals, count: 0 };
  const text = { ...CART_TEXT, total: CHECKOUT_TEXT.confirmation.totalPaid };
  return (
    <Paper sx={PAPER_SX}>
      <SectionTitle sx={{ mb: 2 }}>{CHECKOUT_TEXT.confirmation.summary}</SectionTitle>
      <CartTotalsTable totals={totalsForTable} showCount={false} text={text} />
      <ConfirmationActions onDownload={onDownload} onPrint={onPrint} onShare={onShare} />
      <NextStepsBox deliveryDate={deliveryDate} />
    </Paper>
  );
};

export default ConfirmationSummary;
