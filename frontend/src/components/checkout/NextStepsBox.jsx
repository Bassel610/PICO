import { Box, Stack, Typography } from '@mui/material';
import { CHECKOUT_TEXT } from '@/constants/checkout.text';

const SX = { mt: 4, p: 2, backgroundColor: 'var(--color-background-light)', borderRadius: 2 };

const NextStepsBox = ({ deliveryDate }) => (
  <Box sx={SX}>
    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
      {CHECKOUT_TEXT.confirmation.nextSteps}
    </Typography>
    <Stack spacing={1}>
      {CHECKOUT_TEXT.confirmation.nextLines(deliveryDate).map((line) => (
        <Typography key={line} variant="body2" color="text.secondary">• {line}</Typography>
      ))}
    </Stack>
  </Box>
);

export default NextStepsBox;
