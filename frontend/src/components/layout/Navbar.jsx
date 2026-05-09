import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Box,
  Stack,
  Badge,
  IconButton,
  Typography,
  useTheme,
  useMediaQuery,
  Menu,
  MenuItem,
  Avatar,
  Divider,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { useMainContext } from '@/store/MainContext';
import authService from '@/api/auth.service';
import AuthModal from '@/components/auth/AuthModal';
import MobileNavDrawer from '@/components/layout/MobileNavDrawer';

const CATEGORY_LINKS = ['Fruits', 'Veggies', 'Herbs', 'Honey', 'Gift'];

const navItemStyles = (active) => ({
  color: active ? 'var(--color-primary)' : 'var(--color-text-primary)',
  textDecoration: 'none',
  padding: '12px 16px',
  fontWeight: active ? 600 : 500,
  fontSize: { xs: '14px', md: '16px' },
  lineHeight: '24px',
  borderRadius: '8px',
  transition: 'all 0.3s ease',
  position: 'relative',
  '&:hover': {
    backgroundColor: active ? 'var(--color-secondary)' : 'var(--color-secondary-dark)',
    color: 'var(--color-primary)',
  },
  '&::after': active
    ? {
        content: '""',
        position: 'absolute',
        bottom: '-2px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '60%',
        height: '3px',
        backgroundColor: 'var(--color-primary)',
        borderRadius: '2px',
      }
    : {},
});

const iconButtonStyles = {
  color: 'var(--color-icon-primary)',
  transition: 'all 0.3s ease',
  '&:hover': {
    color: 'var(--color-primary)',
    backgroundColor: 'var(--color-secondary-light)',
    transform: 'translateY(-2px)',
  },
};

const useActiveCategory = () => {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  if (location.pathname === '/') return 'Home';
  if (location.pathname.startsWith('/products')) {
    return searchParams.get('category') || 'All';
  }
  return null;
};

export default function Navbar() {
  const navigate = useNavigate();
  const { logoTrans, cartCount, wishlist, user, setUser } = useMainContext();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const activeCategory = useActiveCategory();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [userMenuAnchor, setUserMenuAnchor] = useState(null);

  const closeUserMenu = () => setUserMenuAnchor(null);

  const handleLogout = async () => {
    try {
      await authService.logout();
      setUser(null);
      closeUserMenu();
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const goTo = (path) => () => {
    closeUserMenu();
    navigate(path);
  };

  return (
    <Stack
      width="100%"
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      px={{ xs: 2, md: 4 }}
      py={2}
      sx={{
        background: 'var(--gradient-background)',
        boxShadow: '0 2px 20px rgba(0,0,0,0.08)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--color-border-light)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}
    >
      <Box component={Link} to="/" sx={{ display: 'flex', alignItems: 'center' }}>
        <img
          src={logoTrans}
          alt="Pico Logo"
          style={{ height: isMobile ? 40 : 50, width: 'auto', cursor: 'pointer' }}
        />
      </Box>

      {!isMobile && (
        <Stack direction="row" spacing={1}>
          <Box component={NavLink} to="/" end sx={navItemStyles(activeCategory === 'Home')}>
            <Typography variant="body1" sx={{ fontWeight: 'inherit' }}>Home</Typography>
          </Box>
          {CATEGORY_LINKS.map((cat) => (
            <Box
              key={cat}
              component={Link}
              to={`/products?category=${encodeURIComponent(cat)}`}
              sx={navItemStyles(activeCategory === cat)}
            >
              <Typography variant="body1" sx={{ fontWeight: 'inherit' }}>{cat}</Typography>
            </Box>
          ))}
        </Stack>
      )}

      {isMobile && (
        <IconButton onClick={() => setDrawerOpen(true)} sx={iconButtonStyles}>
          <MenuIcon />
        </IconButton>
      )}

      <Stack direction="row" spacing={1} alignItems="center">
        <Box
          component={Link}
          to="/admin"
            sx={{
              display: { xs: 'none', sm: 'inline-flex' },
              alignItems: 'center',
              gap: 0.75,
              px: 1.5,
              py: 0.6,
              mr: 0.5,
              borderRadius: '8px 12px 12px 8px',
              background: 'var(--color-primary)',
              color: 'white',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              boxShadow: '0 6px 14px -6px var(--shadow-brand, rgba(166,26,53,0.4))',
              transition: 'transform 160ms ease, box-shadow 160ms ease',
              '&:hover': { transform: 'translateY(-1px)', boxShadow: '0 10px 22px -8px var(--shadow-brand, rgba(166,26,53,0.5))' },
            }}
          >
          <DashboardIcon sx={{ fontSize: 16 }} />
          Dashboard
        </Box>
        <IconButton component={Link} to="/wishlist" sx={iconButtonStyles}>
          <Badge badgeContent={wishlist?.length || 0} color="primary">
            <FavoriteIcon sx={{ fontSize: { xs: 20, md: 24 } }} />
          </Badge>
        </IconButton>

        <IconButton component={Link} to="/cart" sx={iconButtonStyles}>
          <Badge badgeContent={cartCount || 0} color="primary">
            <ShoppingCartIcon sx={{ fontSize: { xs: 20, md: 24 } }} />
          </Badge>
        </IconButton>

        {user ? (
          <IconButton sx={iconButtonStyles} onClick={(e) => setUserMenuAnchor(e.currentTarget)}>
            <Avatar
              src={user.avatar}
              alt={`${user.firstName} ${user.lastName}`}
              sx={{ width: { xs: 24, md: 32 }, height: { xs: 24, md: 32 }, fontSize: '0.8rem' }}
            >
              {user.firstName?.[0]}
              {user.lastName?.[0]}
            </Avatar>
          </IconButton>
        ) : (
          <IconButton sx={iconButtonStyles} onClick={() => setAuthOpen(true)}>
            <AccountCircleOutlinedIcon sx={{ fontSize: { xs: 20, md: 24 } }} />
          </IconButton>
        )}
      </Stack>

      <Menu
        anchorEl={userMenuAnchor}
        open={Boolean(userMenuAnchor)}
        onClose={closeUserMenu}
        sx={{ '& .MuiPaper-root': { borderRadius: 2, minWidth: 220 } }}
      >
        {user && (
          <Box sx={{ p: 2, borderBottom: '1px solid var(--color-border-light)' }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              {user.firstName} {user.lastName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {user.email}
            </Typography>
          </Box>
        )}
        <MenuItem onClick={goTo('/profile')}>My Profile</MenuItem>
        <MenuItem onClick={goTo('/orders')}>Order History</MenuItem>
        <MenuItem onClick={goTo('/wishlist')}>Wishlist</MenuItem>
        <MenuItem onClick={goTo('/admin')}>Dashboard</MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}>
          <Typography color="error">Sign Out</Typography>
        </MenuItem>
      </Menu>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} initialMode="login" />

      <MobileNavDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        currentCategory={activeCategory}
        onAuthClick={() => {
          setDrawerOpen(false);
          setAuthOpen(true);
        }}
      />
    </Stack>
  );
}
