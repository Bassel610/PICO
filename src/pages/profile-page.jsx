import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Paper,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { useState } from 'react';
import {
  Person,
  ShoppingBag,
  Favorite,
  Security,
  Notifications,
} from '@mui/icons-material';
import UserProfile from '../Component/UserProfile';
import OrderHistoryPage from './order-history-page';
import PaymentAnalytics from '../Component/PaymentAnalytics';
import { useMainContext } from '../Context/context';

const ProfilePage = ({ onBack }) => {
  const { user } = useMainContext();
  const [activeTab, setActiveTab] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const tabs = [
    {
      label: 'Profile',
      icon: <Person />,
      component: <UserProfile />,
    },
    {
      label: 'Orders',
      icon: <ShoppingBag />,
      component: <OrderHistoryPage onBack={onBack} />,
    },
    {
      label: 'Wishlist',
      icon: <Favorite />,
      component: (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Favorite sx={{ fontSize: 64, color: 'var(--color-neutral-400)', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
            Your Wishlist
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Save items you love for later
          </Typography>
        </Box>
      ),
    },
    {
      label: 'Payment Analytics',
      icon: <ShoppingBag />,
      component: <PaymentAnalytics />,
    },
    {
      label: 'Security',
      icon: <Security />,
      component: (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Security sx={{ fontSize: 64, color: 'var(--color-neutral-400)', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
            Security Settings
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage your password and security preferences
          </Typography>
        </Box>
      ),
    },
    {
      label: 'Notifications',
      icon: <Notifications />,
      component: (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Notifications sx={{ fontSize: 64, color: 'var(--color-neutral-400)', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
            Notification Settings
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Control how you receive updates and alerts
          </Typography>
        </Box>
      ),
    },
  ];

  if (!user) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
          Please log in to access your profile
        </Typography>
        <Typography variant="body1" color="text.secondary">
          You need to be logged in to view your profile and account settings.
        </Typography>
      </Container>
    );
  }

  return (
    <Box sx={{ py: { xs: 2, md: 4 }, minHeight: '100vh', backgroundColor: 'var(--color-background-light)' }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
            Account Settings
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your profile, orders, and preferences
          </Typography>
        </Box>

        <Paper sx={{ borderRadius: 3, overflow: 'hidden' }}>
          {/* Tabs */}
          <Box sx={{ borderBottom: '1px solid var(--color-border-light)' }}>
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
              variant={isMobile ? 'scrollable' : 'standard'}
              scrollButtons="auto"
              sx={{
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 600,
                  minHeight: 64,
                  px: { xs: 2, md: 3 },
                  '&.Mui-selected': {
                    color: 'var(--color-primary)',
                  },
                },
                '& .MuiTabs-indicator': {
                  backgroundColor: 'var(--color-primary)',
                  height: 3,
                },
              }}
            >
              {tabs.map((tab, index) => (
                <Tab
                  key={index}
                  label={tab.label}
                  icon={tab.icon}
                  iconPosition="start"
                  sx={{
                    '& .MuiTab-iconWrapper': {
                      mr: 1,
                    },
                  }}
                />
              ))}
            </Tabs>
          </Box>

          {/* Tab Content */}
          <Box sx={{ p: { xs: 2, md: 4 } }}>
            {tabs[activeTab]?.component}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default ProfilePage;
