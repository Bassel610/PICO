import { Card, CardContent, Stack, Box, Typography } from '@mui/material';
import { LocalShipping } from '@mui/icons-material';
import SectionTitle from '@/atoms/SectionTitle';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';

const C = CHECKOUT_TEXT.confirmation;

const Block = ({ title, children }) => (
  <Box>
    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>{title}</Typography>
    {children}
  </Box>
);

const ConfirmationShipping = ({ shipping, deliveryDate }) => (
  <Card sx={{ mb: 3, borderRadius: 2 }}>
    <CardContent>
      <SectionTitle sx={{ mb: 2 }}>{C.shippingInfo}</SectionTitle>
      <Stack spacing={2}>
        <Block title={C.deliveryAddress}>
          <Typography variant="body2" color="text.secondary">{shipping.firstName} {shipping.lastName}</Typography>
          <Typography variant="body2" color="text.secondary">
            {shipping.address}{shipping.apartment && `, ${shipping.apartment}`}
          </Typography>
          <Typography variant="body2" color="text.secondary">{shipping.city}, {shipping.state} {shipping.zipCode}</Typography>
          <Typography variant="body2" color="text.secondary">{shipping.country}</Typography>
        </Block>
        <Block title={C.estimatedDelivery}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <LocalShipping color="primary" />
            <Typography variant="body2">{deliveryDate}</Typography>
          </Stack>
        </Block>
        {shipping.specialInstructions && (
          <Block title="Special Instructions">
            <Typography variant="body2" color="text.secondary">{shipping.specialInstructions}</Typography>
          </Block>
        )}
      </Stack>
    </CardContent>
  </Card>
);

export default ConfirmationShipping;
