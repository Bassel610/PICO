import { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
  Stack,
  Divider,
  Alert,
  Avatar,
  IconButton,
  Collapse,
} from '@mui/material';
import {
  Receipt,
  LocalShipping,
  ExpandMore,
  ExpandLess,
  Download,
  Refresh,
  ShoppingCart,
} from '@mui/icons-material';
import { useMainContext } from '../Context/context';
import OrderService from '../services/orderService';

const OrderHistoryPage = ({ onBack }) => {
  const { user, orderHistory, setOrderHistory } = useMainContext();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [statistics, setStatistics] = useState(null);

  useEffect(() => {
    loadOrders();
    loadStatistics();
  }, [orderHistory]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      // Load from OrderService which now persists to localStorage
      const userOrders = await OrderService.getUserOrders(user.id);
      setOrders(userOrders);
      // Sync with context
      setOrderHistory(userOrders);
    } catch (error) {
      console.error('Failed to load orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadStatistics = async () => {
    try {
      const stats = await OrderService.getOrderStatistics(user.id);
      setStatistics(stats);
    } catch (error) {
      console.error('Failed to load statistics:', error);
    }
  };

  const handleExpandOrder = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const getStatusColor = (status) => {
    const colors = {
      confirmed: 'info',
      processing: 'warning',
      shipped: 'primary',
      delivered: 'success',
      cancelled: 'error',
      refunded: 'secondary',
    };
    return colors[status] || 'default';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'shipped':
      case 'out_for_delivery':
        return <LocalShipping />;
      case 'delivered':
        return <Receipt />;
      default:
        return <ShoppingCart />;
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography>Loading orders...</Typography>
      </Container>
    );
  }

  return (
    <Box sx={{ py: { xs: 2, md: 4 }, minHeight: '100vh', backgroundColor: 'var(--color-background-light)' }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
            Order History
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Track and manage your orders
          </Typography>
        </Box>

        {/* Statistics */}
        {statistics && (
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ textAlign: 'center', p: 2 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'var(--color-primary)' }}>
                  {statistics.totalOrders}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Orders
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ textAlign: 'center', p: 2 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'var(--color-success)' }}>
                  ${statistics.totalSpent.toFixed(2)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Spent
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ textAlign: 'center', p: 2 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'var(--color-secondary)' }}>
                  ${statistics.averageOrderValue.toFixed(2)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Average Order
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ textAlign: 'center', p: 2 }}>
                <Button
                  variant="outlined"
                  startIcon={<Refresh />}
                  onClick={loadOrders}
                  sx={{ textTransform: 'none' }}
                >
                  Refresh
                </Button>
              </Card>
            </Grid>
          </Grid>
        )}

        {/* Orders List */}
        {orders.length === 0 ? (
          <Alert severity="info" sx={{ borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>
              No orders found
            </Typography>
            <Typography variant="body2">
              You haven't placed any orders yet. Start shopping to see your orders here!
            </Typography>
          </Alert>
        ) : (
          <Stack spacing={3}>
            {orders.map((order) => (
              <Card key={order.id} sx={{ borderRadius: 2 }}>
                <CardContent>
                  {/* Order Header */}
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    justifyContent="space-between"
                    alignItems={{ xs: 'flex-start', sm: 'center' }}
                    spacing={2}
                    sx={{ mb: 2 }}
                  >
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Order #{order.id}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Placed on {new Date(order.createdAt).toLocaleDateString()}
                      </Typography>
                    </Box>
                    
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Chip
                        icon={getStatusIcon(order.status)}
                        label={order.status.replace('_', ' ').toUpperCase()}
                        color={getStatusColor(order.status)}
                        variant="outlined"
                      />
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        ${order.total?.toFixed(2)}
                      </Typography>
                      <IconButton
                        onClick={() => handleExpandOrder(order.id)}
                        size="small"
                      >
                        {expandedOrder === order.id ? <ExpandLess /> : <ExpandMore />}
                      </IconButton>
                    </Stack>
                  </Stack>

                  {/* Order Summary */}
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      {order.cart?.length || 0} items
                    </Typography>
                    <Divider orientation="vertical" flexItem />
                    <Typography variant="body2" color="text.secondary">
                      {order.shipping?.shippingMethod || 'Standard'} shipping
                    </Typography>
                    {order.trackingNumber && (
                      <>
                        <Divider orientation="vertical" flexItem />
                        <Typography variant="body2" color="text.secondary">
                          Tracking: {order.trackingNumber}
                        </Typography>
                      </>
                    )}
                  </Stack>

                  {/* Expanded Details */}
                  <Collapse in={expandedOrder === order.id}>
                    <Divider sx={{ my: 2 }} />
                    
                    {/* Order Items */}
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                      Order Items
                    </Typography>
                    <Stack spacing={2} sx={{ mb: 3 }}>
                      {order.cart?.map((item) => (
                        <Stack key={item.id} direction="row" spacing={2} alignItems="center">
                          <Avatar
                            src={item.image}
                            alt={item.name}
                            variant="rounded"
                            sx={{ width: 50, height: 50 }}
                          />
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                              {item.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Qty: {item.quantity} × ${item.price}
                            </Typography>
                          </Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            ${(item.price * item.quantity).toFixed(2)}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>

                    {/* Shipping Address */}
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                      Shipping Address
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      {order.shipping?.firstName} {order.shipping?.lastName}<br />
                      {order.shipping?.address}<br />
                      {order.shipping?.city}, {order.shipping?.state} {order.shipping?.zipCode}
                    </Typography>

                    {/* Actions */}
                    <Stack direction="row" spacing={2}>
                      <Button
                        variant="outlined"
                        startIcon={<Receipt />}
                        size="small"
                        sx={{ textTransform: 'none' }}
                      >
                        View Receipt
                      </Button>
                      <Button
                        variant="outlined"
                        startIcon={<Download />}
                        size="small"
                        sx={{ textTransform: 'none' }}
                      >
                        Download Invoice
                      </Button>
                      {order.trackingNumber && (
                        <Button
                          variant="outlined"
                          startIcon={<LocalShipping />}
                          size="small"
                          sx={{ textTransform: 'none' }}
                        >
                          Track Package
                        </Button>
                      )}
                    </Stack>
                  </Collapse>
                </CardContent>
              </Card>
            ))}
          </Stack>
        )}

        {/* Back Button */}
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Button
            variant="contained"
            onClick={onBack}
            sx={{
              backgroundColor: 'var(--color-primary)',
              px: 4,
              py: 1.5,
              textTransform: 'none',
            }}
          >
            Continue Shopping
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default OrderHistoryPage;
