import { Box, Typography, RadioGroup, Stack } from '@mui/material';
import SectionTitle from '@/atoms/SectionTitle';
import { SHIPPING_METHODS } from '@/constants/checkout.options';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';
import SelectableCard from './SelectableCard';

const Price = ({ price }) => (
  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>${price}</Typography>
);

const ShippingMethodList = ({ value, onChange }) => (
  <Box sx={{ mb: 4 }}>
    <SectionTitle sx={{ mb: 2 }}>{CHECKOUT_TEXT.methodTitle}</SectionTitle>
    <RadioGroup value={value} onChange={(e) => onChange(e.target.value)}>
      <Stack spacing={2}>
        {SHIPPING_METHODS.map((m) => (
          <SelectableCard
            key={m.id}
            value={m.id}
            selected={value === m.id}
            onSelect={onChange}
            Icon={m.Icon}
            name={m.name}
            description={m.description}
            popular={m.popular}
            trailing={<Price price={m.price} />}
          />
        ))}
      </Stack>
    </RadioGroup>
  </Box>
);

export default ShippingMethodList;
