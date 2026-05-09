import { Breadcrumbs, Link, Typography } from '@mui/material';
import { ArrowBack, NavigateNext } from '@mui/icons-material';
import { PAGES_TEXT } from '@/constants/pages.text';

const CartBreadcrumbs = ({ onBack }) => (
  <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 3 }}>
    <Link component="button" variant="body2" onClick={onBack} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
      <ArrowBack fontSize="small" />{PAGES_TEXT.cart.continueShopping}
    </Link>
    <Typography variant="body2" color="text.primary">{PAGES_TEXT.cart.pageTitle}</Typography>
  </Breadcrumbs>
);

export default CartBreadcrumbs;
