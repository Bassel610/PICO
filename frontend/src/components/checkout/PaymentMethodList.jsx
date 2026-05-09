import { Box, RadioGroup, Stack } from '@mui/material';
import SectionTitle from '@/atoms/SectionTitle';
import { PAYMENT_METHODS } from '@/constants/checkout.options';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';
import SelectableCard from './SelectableCard';

const PaymentMethodList = ({ value, onChange }) => (
  <Box sx={{ mb: 4 }}>
    <SectionTitle sx={{ mb: 2 }}>{CHECKOUT_TEXT.paymentMethodTitle}</SectionTitle>
    <RadioGroup value={value} onChange={(e) => onChange(e.target.value)}>
      <Stack spacing={2}>
        {PAYMENT_METHODS.map((m) => (
          <SelectableCard
            key={m.id}
            value={m.id}
            selected={value === m.id}
            onSelect={onChange}
            Icon={m.Icon}
            name={m.name}
            description={m.description}
            popular={m.popular}
          />
        ))}
      </Stack>
    </RadioGroup>
  </Box>
);

export default PaymentMethodList;
