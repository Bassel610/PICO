import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import LocalAtmIcon from '@mui/icons-material/LocalAtm';
import { getOverview, getAnalytics } from '@/api/admin.api';
import KpiCard from '../components/KpiCard';
import RevenueChart from '../components/RevenueChart';
import OrdersChart from '../components/OrdersChart';

const STATUS_COLOR = {
  confirmed: 'info',
  processing: 'warning',
  shipped: 'primary',
  delivered: 'success',
  cancelled: 'error',
  refunded: 'secondary',
  pending: 'default',
};

export default function Dashboard() {
  const [overview, setOverview] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.all([getOverview(30), getAnalytics(30)])
      .then(([o, a]) => {
        if (cancelled) return;
        setOverview(o);
        setAnalytics(a);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Failed to load dashboard');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  const kpis = overview?.kpis || {};
  const breakdown = Object.entries(overview?.statusBreakdown || {});

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Overview
        </Typography>
        <Typography color="text.secondary">Last {overview?.windowDays ?? 30} days</Typography>
      </Box>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3}>
          <KpiCard label="Revenue" value={kpis.revenue} format="currency" icon={AttachMoneyIcon} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <KpiCard label="Orders" value={kpis.orderCount} format="integer" icon={ShoppingBagIcon} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <KpiCard
            label="Avg order value"
            value={kpis.averageOrderValue}
            format="currency"
            icon={LocalAtmIcon}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <KpiCard label="New users" value={kpis.newUsers} format="integer" icon={GroupAddIcon} />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12} md={8}>
          <RevenueChart series={analytics?.series || []} />
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                Order status
              </Typography>
              {breakdown.length === 0 ? (
                <Typography color="text.secondary">No orders yet.</Typography>
              ) : (
                <Stack spacing={1}>
                  {breakdown.map(([status, count]) => (
                    <Stack
                      key={status}
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <Chip
                        label={status}
                        size="small"
                        color={STATUS_COLOR[status] || 'default'}
                      />
                      <Typography sx={{ fontWeight: 600 }}>{count}</Typography>
                    </Stack>
                  ))}
                </Stack>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <OrdersChart series={analytics?.series || []} />
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                Top products by revenue
              </Typography>
              {(overview?.topProducts || []).length === 0 ? (
                <Typography color="text.secondary">No sales yet.</Typography>
              ) : (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell align="right">Units</TableCell>
                        <TableCell align="right">Revenue</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {overview.topProducts.map((p) => (
                        <TableRow key={p.id}>
                          <TableCell>{p.name || p.id}</TableCell>
                          <TableCell align="right">{p.units}</TableCell>
                          <TableCell align="right">${p.revenue.toFixed(2)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {(overview?.lowStockProducts || []).length > 0 && (
        <Card sx={{ borderRadius: 3, borderLeft: '4px solid var(--color-error, #d32f2f)' }}>
          <CardContent>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
              <WarningAmberIcon color="error" />
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                Low stock ({overview.lowStockProducts.length})
              </Typography>
            </Stack>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell align="right">Stock</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {overview.lowStockProducts.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell>{p.name}</TableCell>
                      <TableCell>{p.category}</TableCell>
                      <TableCell align="right">{p.stockQuantity ?? 0}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}
    </Stack>
  );
}
