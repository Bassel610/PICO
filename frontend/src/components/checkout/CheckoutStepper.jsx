import { Paper, Stepper, Step, StepLabel, Typography, Box } from '@mui/material';
import {
  ShoppingCart as ShoppingCartIcon,
  LocalShipping as LocalShippingIcon,
  Payment as PaymentIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';
import { CHECKOUT_STEPS } from '@/constants/pages.text';

const ICONS = { ShoppingCart: ShoppingCartIcon, LocalShipping: LocalShippingIcon, Payment: PaymentIcon, CheckCircle: CheckCircleIcon };
const stepIconSx = (active, completed) => ({
  width: 40, height: 40, borderRadius: '50%',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  backgroundColor: completed ? 'var(--color-success)' : active ? 'var(--color-primary)' : 'var(--color-neutral-300)',
  color: 'white', transition: 'all 0.3s ease',
});

const CheckoutStepper = ({ active, isMobile }) => (
  <Paper sx={{ p: { xs: 2, md: 3 }, mb: 3, borderRadius: 3 }}>
    <Stepper activeStep={active} alternativeLabel={!isMobile} orientation={isMobile ? 'vertical' : 'horizontal'}>
      {CHECKOUT_STEPS.map((step) => {
        const Icon = ICONS[step.icon];
        return (
          <Step key={step.key}>
            <StepLabel
              StepIconComponent={({ active: a, completed: c }) => (
                <Box sx={stepIconSx(a, c)}><Icon /></Box>
              )}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{step.label}</Typography>
            </StepLabel>
          </Step>
        );
      })}
    </Stepper>
  </Paper>
);

export default CheckoutStepper;
