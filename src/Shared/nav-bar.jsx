import { Box, Stack, Badge, IconButton, Typography, useTheme, useMediaQuery, Menu, MenuItem, Avatar, Divider } from '@mui/material'
import { useMainContext } from '../Context/context';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import { useState } from 'react';
import AuthModal from '../Component/AuthModal';
import MobileNavDrawer from '../Component/MobileNavDrawer';
import AuthService from '../services/authService';

export default function Navbar({isMain, setIsMain,onWishlistClick , onCartClick, onProfileClick}) {
  const { logoTrans, cartCount, wishlist, user, setUser } = useMainContext();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [userMenuAnchor, setUserMenuAnchor] = useState(null);

  const pages = ['Home', 'Fruits', 'Veggies', 'Herbs', 'Honey', 'Gift'];

  const handleAuthModalOpen = () => setAuthModalOpen(true);
  const handleAuthModalClose = () => setAuthModalOpen(false);

  const handleMobileDrawerOpen = () => setMobileDrawerOpen(true);
  const handleMobileDrawerClose = () => setMobileDrawerOpen(false);

  const handleUserMenuOpen = (event) => setUserMenuAnchor(event.currentTarget);
  const handleUserMenuClose = () => setUserMenuAnchor(null);

  const handleLogout = async () => {
    try {
      await AuthService.logout();
      setUser(null);
      handleUserMenuClose();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const getItemStyles = (currentPage, targetPage) => ({
    color: currentPage === targetPage ? 'var(--color-primary)' : 'var(--color-text-primary)',
    listStyle: 'none',
    padding: '12px 16px',
    fontWeight: currentPage === targetPage ? 600 : 500,
    fontSize: { xs: '14px', md: '16px' },
    lineHeight: '24px',
    cursor: 'pointer',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    position: 'relative',
    '&:hover': {
      backgroundColor: currentPage === targetPage ? 'var(--color-secondary)' : 'var(--color-secondary-dark)',
      color: 'var(--color-primary)',
    },
    '&::after': currentPage === targetPage ? {
      content: '""',
      position: 'absolute',
      bottom: '-2px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '60%',
      height: '3px',
      backgroundColor: 'var(--color-primary)',
      borderRadius: '2px',
    } : {},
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

  return (
    <Stack
      width='100%'
      direction='row'
      alignItems='center'
      justifyContent='space-between'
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
      {/* Logo */}
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <img
          src={logoTrans}
          alt='Pico Logo'
          style={{
            height: isMobile ? '40px' : '50px',
            width: 'auto',
            cursor: 'pointer',
          }}
          onClick={() => setIsMain('Home')}
        />
      </Box>

      {/* Desktop Navigation */}
      {!isMobile && (
        <Stack direction='row' spacing={1}>
          {pages.map((page) => (
            <Box
              key={page}
              onClick={() => setIsMain(page)}
              sx={getItemStyles(isMain, page)}
            >
              <Typography variant="body1" sx={{ fontWeight: 'inherit' }}>
                {page}
              </Typography>
            </Box>
          ))}
        </Stack>
      )}

      {/* Mobile Menu Button */}
      {isMobile && (
        <IconButton
          onClick={handleMobileDrawerOpen}
          sx={iconButtonStyles}
        >
          <MenuIcon />
        </IconButton>
      )}

      {/* Action Icons */}
      <Stack direction='row' spacing={1}>
        {/* Wishlist */}
        <IconButton 
        sx={iconButtonStyles}
        onClick={onWishlistClick}
        >
          <Badge
            badgeContent={wishlist?.length || 0}
            color="primary"
            sx={{
              '& .MuiBadge-badge': {
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                fontSize: '0.75rem',
                minWidth: '18px',
                height: '18px',
              }
            }}
          >
            <FavoriteIcon sx={{ fontSize: { xs: 20, md: 24 } }} />
          </Badge>
        </IconButton>

        {/* Shopping Cart */}
        <IconButton
          sx={iconButtonStyles}
          onClick={onCartClick}
        >
          <Badge
            badgeContent={cartCount || 0}
            color="primary"
            sx={{
              '& .MuiBadge-badge': {
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                fontSize: '0.75rem',
                minWidth: '18px',
                height: '18px',
              }
            }}
          >
            <ShoppingCartIcon sx={{ fontSize: { xs: 20, md: 24 } }} />
          </Badge>
        </IconButton>

        {/* User Account */}
        {user ? (
          <IconButton
            sx={iconButtonStyles}
            onClick={handleUserMenuOpen}
          >
            <Avatar
              src={user.avatar}
              alt={`${user.firstName} ${user.lastName}`}
              sx={{
                width: { xs: 24, md: 32 },
                height: { xs: 24, md: 32 },
                fontSize: '0.8rem',
              }}
            >
              {user.firstName?.[0]}{user.lastName?.[0]}
            </Avatar>
          </IconButton>
        ) : (
          <IconButton
            sx={iconButtonStyles}
            onClick={handleAuthModalOpen}
          >
            <AccountCircleOutlinedIcon sx={{ fontSize: { xs: 20, md: 24 } }} />
          </IconButton>
        )}
      </Stack>

      {/* Mobile Menu Dropdown */}
      {isMobile && mobileMenuOpen && (
        <Box
          sx={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            backgroundColor: 'white',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            borderRadius: '0 0 16px 16px',
            p: 2,
            zIndex: 999,
            maxHeight: '70vh',
            overflowY: 'auto',
          }}
        >
          <Stack spacing={1}>
            {pages.map((page) => (
              <Box
                key={page}
                onClick={() => {
                  setIsMain(page);
                  setMobileMenuOpen(false);
                }}
                sx={{
                  ...getItemStyles(isMain, page),
                  width: '100%',
                  textAlign: 'center',
                  minHeight: '48px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 2,
                  '&:active': {
                    backgroundColor: 'var(--color-secondary)',
                  },
                }}
              >
                <Typography variant="body1" sx={{ fontWeight: 'inherit', fontSize: '1.1rem' }}>
                  {page}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>
      )}

      {/* Mobile Menu Overlay */}
      {isMobile && mobileMenuOpen && (
        <Box
          onClick={() => setMobileMenuOpen(false)}
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            zIndex: 998,
          }}
        />
      )}

      {/* User Menu */}
      <Menu
        anchorEl={userMenuAnchor}
        open={Boolean(userMenuAnchor)}
        onClose={handleUserMenuClose}
        sx={{
          '& .MuiPaper-root': {
            borderRadius: 2,
            minWidth: 200,
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          },
        }}
      >
        {user && (
          <>
            <Box sx={{ p: 2, borderBottom: '1px solid var(--color-border-light)' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                {user.firstName} {user.lastName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user.email}
              </Typography>
            </Box>

            <MenuItem onClick={() => {
              handleUserMenuClose();
              onProfileClick?.();
            }}>
              <Typography>My Profile</Typography>
            </MenuItem>

            <MenuItem onClick={handleUserMenuClose}>
              <Typography>Order History</Typography>
            </MenuItem>

            <MenuItem onClick={handleUserMenuClose}>
              <Typography>Wishlist</Typography>
            </MenuItem>

            <Divider />

            <MenuItem onClick={handleLogout}>
              <Typography color="error">Sign Out</Typography>
            </MenuItem>
          </>
        )}
      </Menu>

      {/* Auth Modal */}
      <AuthModal
        open={authModalOpen}
        onClose={handleAuthModalClose}
        initialMode="login"
      />

      {/* Mobile Navigation Drawer */}
      <MobileNavDrawer
        open={mobileDrawerOpen}
        onClose={handleMobileDrawerClose}
        currentPage={isMain}
        onPageChange={setIsMain}
        onCartClick={onCartClick}
        onProfileClick={onProfileClick}
        onAuthClick={handleAuthModalOpen}
      />
    </Stack>
  )
}
