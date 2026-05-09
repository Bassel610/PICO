import { Link } from '@mui/material';

const BRAND_LINK_SX = {
  color: 'var(--color-primary)',
  fontWeight: 600,
  textDecoration: 'none',
  '&:hover': { textDecoration: 'underline' },
};

const BrandLink = ({ children, sx, ...rest }) => (
  <Link sx={{ ...BRAND_LINK_SX, ...sx }} {...rest}>
    {children}
  </Link>
);

export default BrandLink;
