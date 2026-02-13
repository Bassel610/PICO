import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Divider,
  Chip,
  Stack,
  LinearProgress,
} from '@mui/material';
import {
  TrendingUp,
  Payment,
  Receipt,
  CreditCard,
  LocalShipping,
  AccountBalance,
} from '@mui/icons-material';
import PaymentAnalyticsService from '../services/paymentAnalyticsService';
import { useMainContext } from '../Context/context';

const PaymentAnalytics = () => {
  const { user } = useMainContext();
  const [analytics, setAnalytics] = useState(null);
  const [recentPayments, setRecentPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, [user]);

  const loadAnalytics = () => {
    try {
      setLoading(true);
      const userId = user?.id;
      const analyticsData = PaymentAnalyticsService.getAnalytics(userId);
      const recent = PaymentAnalyticsService.getRecentPayments(5, userId);
      
      setAnalytics(analyticsData);
      setRecentPayments(recent);
    } catch (error) {
      console.error('Failed to load payment analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Payment Analytics
        </Typography>
        <LinearProgress />
      </Box>
    );
  }

  if (!analytics || analytics.totalPayments === 0) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Payment sx={{ fontSize: 64, color: 'var(--color-neutral-400)', mb: 2 }} />
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
          No Payment History
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Your payment history and analytics will appear here after your first purchase.
        </Typography>
      </Box>
    );
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        Payment Analytics
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    backgroundColor: 'var(--color-primary-light)',
                  }}
                >
                  <AccountBalance sx={{ color: 'var(--color-primary)' }} />
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {formatCurrency(analytics.totalAmount)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Spent
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    backgroundColor: 'var(--color-success-light)',
                  }}
                >
                  <Receipt sx={{ color: 'var(--color-success)' }} />
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {analytics.totalPayments}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Orders
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    backgroundColor: 'var(--color-secondary-light)',
                  }}
                >
                  <TrendingUp sx={{ color: 'var(--color-secondary)' }} />
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {formatCurrency(analytics.averagePayment)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Average Order
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 2,
                    backgroundColor: 'var(--color-warning-light)',
                  }}
                >
                  <LocalShipping sx={{ color: 'var(--color-warning)' }} />
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {formatCurrency(analytics.totalShipping)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Shipping
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Payment Methods */}
      {Object.keys(analytics.byMethod).length > 0 && (
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Payment Methods
          </Typography>
          <Grid container spacing={2}>
            {Object.entries(analytics.byMethod).map(([method, data]) => (
              <Grid item xs={12} sm={6} md={4} key={method}>
                <Box sx={{ p: 2, backgroundColor: 'var(--color-background-light)', borderRadius: 2 }}>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                    <CreditCard fontSize="small" />
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                      {method}
                    </Typography>
                  </Stack>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {formatCurrency(data.amount)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {data.count} transaction{data.count !== 1 ? 's' : ''}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Paper>
      )}

      {/* Recent Payments */}
      {recentPayments.length > 0 && (
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Recent Payments
          </Typography>
          <Stack spacing={2}>
            {recentPayments.map((payment) => (
              <Box key={payment.id}>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  justifyContent="space-between"
                  alignItems={{ xs: 'flex-start', sm: 'center' }}
                  spacing={2}
                >
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Order #{payment.orderId}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(payment.date)} • {payment.itemCount} items
                    </Typography>
                  </Box>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Chip
                      label={payment.status}
                      color={payment.status === 'completed' ? 'success' : 'default'}
                      size="small"
                      sx={{ textTransform: 'capitalize' }}
                    />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {formatCurrency(payment.amount)}
                    </Typography>
                  </Stack>
                </Stack>
                <Divider sx={{ mt: 2 }} />
              </Box>
            ))}
          </Stack>
        </Paper>
      )}

      {/* Breakdown */}
      <Paper sx={{ p: 3, mt: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Cost Breakdown
        </Typography>
        <Stack spacing={2}>
          <Box>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
              <Typography variant="body2">Subtotal</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {formatCurrency(analytics.totalAmount - analytics.totalTax - analytics.totalShipping)}
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={((analytics.totalAmount - analytics.totalTax - analytics.totalShipping) / analytics.totalAmount) * 100}
              sx={{ height: 8, borderRadius: 1 }}
            />
          </Box>
          <Box>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
              <Typography variant="body2">Tax</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {formatCurrency(analytics.totalTax)}
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={(analytics.totalTax / analytics.totalAmount) * 100}
              sx={{ height: 8, borderRadius: 1 }}
              color="secondary"
            />
          </Box>
          <Box>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
              <Typography variant="body2">Shipping</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {formatCurrency(analytics.totalShipping)}
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={(analytics.totalShipping / analytics.totalAmount) * 100}
              sx={{ height: 8, borderRadius: 1 }}
              color="warning"
            />
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default PaymentAnalytics;
