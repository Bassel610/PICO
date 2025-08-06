import {
  Drawer,
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Divider,
  Avatar,
  Stack,
  Badge,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Close,
  Home,
  Apple,
  LocalFlorist,
  CardGiftcard,
  ShoppingCart,
  Favorite,
  Person,
  Settings,
  ExitToApp,
  Login,
} from '@mui/icons-material';
import { useMainContext } from '../Context/context';

const MobileNavDrawer = ({ 
  open, 
  onClose, 
  currentPage, 
  onPageChange, 
  onCartClick, 
  onProfileClick,
  onAuthClick 
}) => {
  const { user, cartCount, wishlist } = useMainContext();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const navigationItems = [
    {
      id: 'Fruits',
      label: 'Fresh Fruits',
      icon: <Apple />,
      color: 'var(--color-primary)',
    },
    {
      id: 'Veggies',
      label: 'Vegetables',
      icon: <Apple />,
      color: 'var(--color-success)',
    },
    {
      id: 'Herbs',
      label: 'Herbs & Spices',
      icon: <LocalFlorist />,
      color: 'var(--color-secondary)',
    },
    {
      id: 'Honey',
      label: 'Honey & Natural',
      icon: <Home />,
      color: 'var(--color-warning)',
    },
    {
      id: 'Gift',
      label: 'Gift Baskets',
      icon: <CardGiftcard />,
      color: 'var(--color-error)',
    },
  ];

  const handleNavigation = (pageId) => {
    onPageChange(pageId);
    onClose();
  };

  const handleCartClick = () => {
    onCartClick();
    onClose();
  };

  const handleProfileClick = () => {
    onProfileClick();
    onClose();
  };

  const handleAuthClick = () => {
    onAuthClick();
    onClose();
  };

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: { xs: '85vw', sm: 320 },
          maxWidth: '100vw',
          backgroundColor: 'var(--color-background-default)',
        },
      }}
    >
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Box
          sx={{
            p: 3,
            background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)',
            color: 'white',
            position: 'relative',
          }}
        >
          <IconButton
            onClick={onClose}
            sx={{
              position: 'absolute',
              top: 16,
              right: 16,
              color: 'white',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
              },
            }}
          >
            <Close />
          </IconButton>

          {user ? (
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar
                src={user.avatar}
                alt={`${user.firstName} ${user.lastName}`}
                sx={{
                  width: 56,
                  height: 56,
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                }}
              >
                {user.firstName?.[0]}{user.lastName?.[0]}
              </Avatar>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                  {user.firstName} {user.lastName}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  {user.email}
                </Typography>
              </Box>
            </Stack>
          ) : (
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                Welcome to Pico
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Fresh, organic produce delivered
              </Typography>
            </Box>
          )}
        </Box>

        {/* Navigation Items */}
        <Box sx={{ flex: 1, overflow: 'auto' }}>
          <List sx={{ py: 2 }}>
            {navigationItems.map((item) => (
              <ListItem key={item.id} disablePadding>
                <ListItemButton
                  onClick={() => handleNavigation(item.id)}
                  selected={currentPage === item.id}
                  sx={{
                    mx: 2,
                    mb: 1,
                    borderRadius: 2,
                    '&.Mui-selected': {
                      backgroundColor: 'var(--color-secondary-light)',
                      '& .MuiListItemIcon-root': {
                        color: item.color,
                      },
                      '& .MuiListItemText-primary': {
                        fontWeight: 600,
                        color: 'var(--color-primary)',
                      },
                    },
                    '&:hover': {
                      backgroundColor: 'var(--color-background-light)',
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      color: currentPage === item.id ? item.color : 'var(--color-text-secondary)',
                      minWidth: 40,
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: '0.95rem',
                      fontWeight: currentPage === item.id ? 600 : 400,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Divider sx={{ mx: 2, my: 1 }} />

          {/* Quick Actions */}
          <List sx={{ py: 1 }}>
            <ListItem disablePadding>
              <ListItemButton
                onClick={handleCartClick}
                sx={{
                  mx: 2,
                  mb: 1,
                  borderRadius: 2,
                  '&:hover': {
                    backgroundColor: 'var(--color-background-light)',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <Badge
                    badgeContent={cartCount}
                    color="primary"
                    sx={{
                      '& .MuiBadge-badge': {
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                      },
                    }}
                  >
                    <ShoppingCart sx={{ color: 'var(--color-text-secondary)' }} />
                  </Badge>
                </ListItemIcon>
                <ListItemText
                  primary="Shopping Cart"
                  secondary={cartCount > 0 ? `${cartCount} items` : 'Empty'}
                  primaryTypographyProps={{ fontSize: '0.95rem' }}
                  secondaryTypographyProps={{ fontSize: '0.8rem' }}
                />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding>
              <ListItemButton
                sx={{
                  mx: 2,
                  mb: 1,
                  borderRadius: 2,
                  '&:hover': {
                    backgroundColor: 'var(--color-background-light)',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <Badge
                    badgeContent={wishlist?.length || 0}
                    color="secondary"
                    sx={{
                      '& .MuiBadge-badge': {
                        backgroundColor: 'var(--color-secondary)',
                        color: 'white',
                      },
                    }}
                  >
                    <Favorite sx={{ color: 'var(--color-text-secondary)' }} />
                  </Badge>
                </ListItemIcon>
                <ListItemText
                  primary="Wishlist"
                  secondary={`${wishlist?.length || 0} items`}
                  primaryTypographyProps={{ fontSize: '0.95rem' }}
                  secondaryTypographyProps={{ fontSize: '0.8rem' }}
                />
              </ListItemButton>
            </ListItem>
          </List>

          {user && (
            <>
              <Divider sx={{ mx: 2, my: 1 }} />

              {/* User Actions */}
              <List sx={{ py: 1 }}>
                <ListItem disablePadding>
                  <ListItemButton
                    onClick={handleProfileClick}
                    sx={{
                      mx: 2,
                      mb: 1,
                      borderRadius: 2,
                      '&:hover': {
                        backgroundColor: 'var(--color-background-light)',
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      <Person sx={{ color: 'var(--color-text-secondary)' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary="My Profile"
                      primaryTypographyProps={{ fontSize: '0.95rem' }}
                    />
                  </ListItemButton>
                </ListItem>

                <ListItem disablePadding>
                  <ListItemButton
                    sx={{
                      mx: 2,
                      mb: 1,
                      borderRadius: 2,
                      '&:hover': {
                        backgroundColor: 'var(--color-background-light)',
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      <Settings sx={{ color: 'var(--color-text-secondary)' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Settings"
                      primaryTypographyProps={{ fontSize: '0.95rem' }}
                    />
                  </ListItemButton>
                </ListItem>
              </List>
            </>
          )}
        </Box>

        {/* Footer */}
        <Box sx={{ p: 2, borderTop: '1px solid var(--color-border-light)' }}>
          {user ? (
            <ListItemButton
              sx={{
                borderRadius: 2,
                color: 'var(--color-error)',
                '&:hover': {
                  backgroundColor: 'var(--color-error-light)',
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <ExitToApp sx={{ color: 'var(--color-error)' }} />
              </ListItemIcon>
              <ListItemText
                primary="Sign Out"
                primaryTypographyProps={{ fontSize: '0.95rem', fontWeight: 500 }}
              />
            </ListItemButton>
          ) : (
            <ListItemButton
              onClick={handleAuthClick}
              sx={{
                borderRadius: 2,
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                '&:hover': {
                  backgroundColor: 'var(--color-primary-dark)',
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <Login sx={{ color: 'white' }} />
              </ListItemIcon>
              <ListItemText
                primary="Sign In"
                primaryTypographyProps={{ fontSize: '0.95rem', fontWeight: 600 }}
              />
            </ListItemButton>
          )}
        </Box>
      </Box>
    </Drawer>
  );
};

export default MobileNavDrawer;
