import { Box, Avatar, Typography, Divider, List, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { Link } from 'react-router-dom';
import StorefrontIcon from '@mui/icons-material/Storefront';
import LogoutIcon from '@mui/icons-material/Logout';
import { ADMIN_TEXT } from '@/constants/admin.text';
import AdminNavList from './AdminNavList';

const ITEM_SX = { mx: 1, mb: 0.5, borderRadius: 2 };

const AdminSidebar = ({ width, user, onItemClick, onLogout }) => (
  <Box sx={{ width, display: 'flex', flexDirection: 'column', height: '100%' }}>
    <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
      <Avatar sx={{ bgcolor: 'var(--color-primary)' }}>P</Avatar>
      <Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{ADMIN_TEXT.brand}</Typography>
        <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
      </Box>
    </Box>
    <Divider />
    <Box sx={{ flex: 1, overflow: 'hidden' }}>
      <AdminNavList onItemClick={onItemClick} />
    </Box>
    <Divider />
    <List>
      <ListItemButton component={Link} to="/" sx={ITEM_SX}>
        <ListItemIcon sx={{ minWidth: 40 }}><StorefrontIcon /></ListItemIcon>
        <ListItemText primary={ADMIN_TEXT.backToStore} />
      </ListItemButton>
      <ListItemButton onClick={onLogout} sx={ITEM_SX}>
        <ListItemIcon sx={{ minWidth: 40 }}><LogoutIcon /></ListItemIcon>
        <ListItemText primary={ADMIN_TEXT.signOut} />
      </ListItemButton>
    </List>
  </Box>
);

export default AdminSidebar;
