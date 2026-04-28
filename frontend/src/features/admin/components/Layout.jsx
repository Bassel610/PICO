import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Avatar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import CategoryIcon from '@mui/icons-material/Category';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import ArticleIcon from '@mui/icons-material/Article';
import StorefrontIcon from '@mui/icons-material/Storefront';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import { useMainContext } from '@/store/MainContext';

const NAV_WIDTH = 240;

const NAV_ITEMS = [
  { to: '/admin', label: 'Overview', icon: DashboardIcon, end: true },
  { to: '/admin/products', label: 'Products', icon: Inventory2Icon },
  { to: '/admin/categories', label: 'Categories', icon: CategoryIcon },
  { to: '/admin/orders', label: 'Orders', icon: ReceiptLongIcon },
  { to: '/admin/users', label: 'Users', icon: PeopleAltIcon },
  { to: '/admin/site-content', label: 'Site Content', icon: ArticleIcon },
];

const NavList = ({ onItemClick }) => (
  <List sx={{ pt: 1 }}>
    {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
      <ListItemButton
        key={to}
        component={NavLink}
        to={to}
        end={end}
        onClick={onItemClick}
        sx={{
          mx: 1,
          mb: 0.5,
          borderRadius: 2,
          '&.active': {
            backgroundColor: 'var(--color-primary)',
            color: 'white',
            '& .MuiListItemIcon-root': { color: 'white' },
          },
        }}
      >
        <ListItemIcon sx={{ minWidth: 40 }}>
          <Icon />
        </ListItemIcon>
        <ListItemText primary={label} primaryTypographyProps={{ fontWeight: 500 }} />
      </ListItemButton>
    ))}
  </List>
);

export default function Layout() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const { user, logoutUser } = useMainContext();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = async () => {
    await logoutUser();
    navigate('/');
  };

  const sidebar = (
    <Box sx={{ width: NAV_WIDTH, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
        <Avatar sx={{ bgcolor: 'var(--color-primary)' }}>P</Avatar>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            PICO Admin
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {user?.email}
          </Typography>
        </Box>
      </Box>
      <Divider />
      <Box sx={{ flex: 1, overflowY: 'auto' }}>
        <NavList onItemClick={() => isMobile && setDrawerOpen(false)} />
      </Box>
      <Divider />
      <List>
        <ListItemButton component={Link} to="/" sx={{ mx: 1, mb: 0.5, borderRadius: 2 }}>
          <ListItemIcon sx={{ minWidth: 40 }}>
            <StorefrontIcon />
          </ListItemIcon>
          <ListItemText primary="Back to store" />
        </ListItemButton>
        <ListItemButton onClick={handleLogout} sx={{ mx: 1, mb: 1, borderRadius: 2 }}>
          <ListItemIcon sx={{ minWidth: 40 }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Sign out" />
        </ListItemButton>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Mobile top bar */}
      {isMobile && (
        <AppBar position="fixed" elevation={0} sx={{ backgroundColor: 'white', color: 'text.primary' }}>
          <Toolbar>
            <IconButton edge="start" onClick={() => setDrawerOpen(true)}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" sx={{ ml: 1, fontWeight: 600 }}>
              PICO Admin
            </Typography>
          </Toolbar>
        </AppBar>
      )}

      {isMobile ? (
        <Drawer
          variant="temporary"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{ '& .MuiDrawer-paper': { width: NAV_WIDTH } }}
        >
          {sidebar}
        </Drawer>
      ) : (
        <Drawer
          variant="permanent"
          sx={{
            width: NAV_WIDTH,
            flexShrink: 0,
            '& .MuiDrawer-paper': { width: NAV_WIDTH, boxSizing: 'border-box' },
          }}
          open
        >
          {sidebar}
        </Drawer>
      )}

      <Box
        component="main"
        sx={{
          flex: 1,
          backgroundColor: 'var(--color-background-light, #f7f8fa)',
          p: { xs: 2, md: 4 },
          mt: isMobile ? 8 : 0,
          minHeight: '100vh',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}
