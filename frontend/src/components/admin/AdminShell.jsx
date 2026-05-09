import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { AppBar, Box, Drawer, IconButton, Toolbar, Typography, useMediaQuery, useTheme } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useMainContext } from '@/store/MainContext';
import { ADMIN_TEXT } from '@/constants/admin.text';
import AdminSidebar from './AdminSidebar';

const NAV_WIDTH = 240;
const MAIN_SX = (mobile) => ({
  flex: 1, backgroundColor: 'var(--color-background-light, #f7f8fa)',
  p: { xs: 2, md: 4 }, mt: mobile ? 8 : 0, minHeight: '100vh',
});

const AdminLayout = () => {
  const isMobile = useMediaQuery(useTheme().breakpoints.down('md'));
  const navigate = useNavigate();
  const { user, logoutUser } = useMainContext();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = async () => { await logoutUser(); navigate('/'); };
  const sidebar = <AdminSidebar width={NAV_WIDTH} user={user} onItemClick={() => isMobile && setDrawerOpen(false)} onLogout={handleLogout} />;

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {isMobile && (
        <AppBar position="fixed" elevation={0} sx={{ backgroundColor: 'white', color: 'text.primary' }}>
          <Toolbar>
            <IconButton edge="start" onClick={() => setDrawerOpen(true)}><MenuIcon /></IconButton>
            <Typography variant="h6" sx={{ ml: 1, fontWeight: 600 }}>{ADMIN_TEXT.brand}</Typography>
          </Toolbar>
        </AppBar>
      )}
      {isMobile ? (
        <Drawer variant="temporary" open={drawerOpen} onClose={() => setDrawerOpen(false)} ModalProps={{ keepMounted: true }} sx={{ '& .MuiDrawer-paper': { width: NAV_WIDTH } }}>
          {sidebar}
        </Drawer>
      ) : (
        <Drawer variant="permanent" sx={{ width: NAV_WIDTH, flexShrink: 0, '& .MuiDrawer-paper': { width: NAV_WIDTH, boxSizing: 'border-box' } }} open>
          {sidebar}
        </Drawer>
      )}
      <Box component="main" sx={MAIN_SX(isMobile)}><Outlet /></Box>
    </Box>
  );
};

export default AdminLayout;
