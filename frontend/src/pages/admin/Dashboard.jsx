import { useEffect, useState } from 'react';
import { Alert, Box, Card, CardContent, Chip, CircularProgress, Grid, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import LocalAtmIcon from '@mui/icons-material/LocalAtm';
import { getOverview, getAnalytics } from '@/api/admin.api';
import KpiCard from '@/components/admin/KpiCard';
import RevenueChart from '@/components/admin/RevenueChart';
import OrdersChart from '@/components/admin/OrdersChart';
import SectionTitle from '@/atoms/SectionTitle';
import { ADMIN_TEXT, ORDER_STATUS_COLOR } from '@/constants/admin.text';

const Dashboard = () => {
  const [overview, setOverview] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.all([getOverview(30), getAnalytics(30)])
      .then(([o, a]) => { if (!cancelled) { setOverview(o); setAnalytics(a); } })
      .catch((err) => { if (!cancelled) setError(err.message || ADMIN_TEXT.dashboard.failed); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}><CircularProgress /></Box>;
  }
  if (error) return <Alert severity="error">{error}</Alert>;

  const kpis = overview?.kpis || {};
  const breakdown = Object.entries(overview?.statusBreakdown || {});

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: "1.5rem", md: "2.125rem" } }}>{ADMIN_TEXT.dashboard.title}</Typography>
        <Typography color="text.secondary">{ADMIN_TEXT.dashboard.windowDays(overview?.windowDays ?? 30)}</Typography>
      </Box>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3}><KpiCard label={ADMIN_TEXT.dashboard.revenueLabel} value={kpis.revenue} format="currency" icon={AttachMoneyIcon} /></Grid>
        <Grid item xs={12} sm={6} md={3}><KpiCard label={ADMIN_TEXT.dashboard.ordersLabel} value={kpis.orderCount} format="integer" icon={ShoppingBagIcon} /></Grid>
        <Grid item xs={12} sm={6} md={3}><KpiCard label={ADMIN_TEXT.dashboard.aov} value={kpis.averageOrderValue} format="currency" icon={LocalAtmIcon} /></Grid>
        <Grid item xs={12} sm={6} md={3}><KpiCard label={ADMIN_TEXT.dashboard.newUsers} value={kpis.newUsers} format="integer" icon={GroupAddIcon} /></Grid>
      </Grid>
      <Grid container spacing={2}>
        <Grid item xs={12} md={8}><RevenueChart series={analytics?.series || []} /></Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent>
              <SectionTitle sx={{ mb: 2, fontSize: '1rem' }}>{ADMIN_TEXT.dashboard.statusTitle}</SectionTitle>
              {breakdown.length === 0 ? (
                <Typography color="text.secondary">{ADMIN_TEXT.dashboard.noOrders}</Typography>
              ) : (
                <Stack spacing={1}>
                  {breakdown.map(([status, count]) => (
                    <Stack key={status} direction="row" alignItems="center" justifyContent="space-between">
                      <Chip label={status} size="small" color={ORDER_STATUS_COLOR[status] || 'default'} />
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
        <Grid item xs={12} md={6}><OrdersChart series={analytics?.series || []} /></Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, height: '100%' }}>
            <CardContent>
              <SectionTitle sx={{ mb: 2, fontSize: '1rem' }}>{ADMIN_TEXT.dashboard.topProducts}</SectionTitle>
              {(overview?.topProducts || []).length === 0 ? (
                <Typography color="text.secondary">{ADMIN_TEXT.dashboard.noSales}</Typography>
              ) : (
                <TableContainer>
                  <Table size="small">
                    <TableHead><TableRow><TableCell>Name</TableCell><TableCell align="right">Units</TableCell><TableCell align="right">Revenue</TableCell></TableRow></TableHead>
                    <TableBody>
                      {overview.topProducts.map((p) => (
                        <TableRow key={p.id}><TableCell>{p.name || p.id}</TableCell><TableCell align="right">{p.units}</TableCell><TableCell align="right">${p.revenue.toFixed(2)}</TableCell></TableRow>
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
              <SectionTitle sx={{ fontSize: '1rem' }}>{ADMIN_TEXT.dashboard.lowStock(overview.lowStockProducts.length)}</SectionTitle>
            </Stack>
            <TableContainer>
              <Table size="small">
                <TableHead><TableRow><TableCell>Name</TableCell><TableCell>Category</TableCell><TableCell align="right">Stock</TableCell></TableRow></TableHead>
                <TableBody>
                  {overview.lowStockProducts.map((p) => (
                    <TableRow key={p.id}><TableCell>{p.name}</TableCell><TableCell>{p.category}</TableCell><TableCell align="right">{p.stockQuantity ?? 0}</TableCell></TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}
    </Stack>
  );
};

export default Dashboard;
