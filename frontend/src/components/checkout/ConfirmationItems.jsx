import { Card, CardContent, Stack, Box, Avatar, Typography, Divider } from '@mui/material';
import SectionTitle from '@/atoms/SectionTitle';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';

const ItemRow = ({ item }) => (
  <Box>
    <Stack direction="row" spacing={2} alignItems="center">
      <Avatar src={item.image} alt={item.name} variant="rounded" sx={{ width: 60, height: 60 }} />
      <Box sx={{ flex: 1 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{item.name}</Typography>
        <Typography variant="body2" color="text.secondary">{item.category} • {item.weight}</Typography>
        <Typography variant="body2" color="text.secondary">
          {CHECKOUT_TEXT.confirmation.qtyLine(item.quantity, item.price)}
        </Typography>
      </Box>
      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>${(item.price * item.quantity).toFixed(2)}</Typography>
    </Stack>
    <Divider sx={{ mt: 2 }} />
  </Box>
);

const ConfirmationItems = ({ cart }) => (
  <Card sx={{ mb: 3, borderRadius: 2 }}>
    <CardContent>
      <SectionTitle sx={{ mb: 2 }}>{CHECKOUT_TEXT.confirmation.items}</SectionTitle>
      <Stack spacing={2}>
        {cart.map((item) => <ItemRow key={item.id} item={item} />)}
      </Stack>
    </CardContent>
  </Card>
);

export default ConfirmationItems;
