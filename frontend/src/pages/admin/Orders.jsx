import { useEffect, useState } from 'react';
import { Alert, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, MenuItem, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import { listOrders, updateOrder } from '@/api/admin.api';
import { ADMIN_TEXT, ORDER_STATUSES, ORDER_STATUS_COLOR } from '@/constants/admin.text';
import { formatFirestoreDate } from '@/lib/format';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  const refresh = async (filter = statusFilter) => {
    setLoading(true);
    try { const { items } = await listOrders({ status: filter || undefined, limit: 100 }); setOrders(items); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { refresh(statusFilter); }, [statusFilter]);

  const handleSave = async () => {
    setBusy(true);
    try {
      await updateOrder(editing.id, { status: editing.status, trackingNumber: editing.trackingNumber || undefined });
      setEditing(null);
      await refresh();
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  };

  return (
    <Stack spacing={2}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" alignItems={{ sm: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: "1.5rem", md: "2.125rem" } }}>{ADMIN_TEXT.orders.title}</Typography>
        <TextField select size="small" label={ADMIN_TEXT.orders.statusFilter} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} sx={{ minWidth: 200 }}>
          <MenuItem value="">{ADMIN_TEXT.orders.allStatuses}</MenuItem>
          {ORDER_STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
        </TextField>
      </Stack>
      {error && <Alert severity="error" onClose={() => setError(null)}>{error}</Alert>}
      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Items</TableCell>
              <TableCell align="right">Total</TableCell>
              <TableCell align="center">Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading && <TableRow><TableCell colSpan={7} sx={{ textAlign: 'center', py: 4 }}><Typography color="text.secondary">{ADMIN_TEXT.orders.loading}</Typography></TableCell></TableRow>}
            {!loading && orders.length === 0 && <TableRow><TableCell colSpan={7} sx={{ textAlign: 'center', py: 4 }}><Typography color="text.secondary">{ADMIN_TEXT.orders.empty}</Typography></TableCell></TableRow>}
            {orders.map((o) => (
              <TableRow key={o.id}>
                <TableCell sx={{ fontFamily: 'monospace' }}>{o.id}</TableCell>
                <TableCell>{formatFirestoreDate(o.createdAt)}</TableCell>
                <TableCell><Typography variant="body2">{o.shipping?.email || o.userId}</Typography></TableCell>
                <TableCell>{o.items?.length ?? 0}</TableCell>
                <TableCell align="right">${Number(o.total ?? 0).toFixed(2)}</TableCell>
                <TableCell align="center"><Chip size="small" label={o.status} color={ORDER_STATUS_COLOR[o.status] || 'default'} /></TableCell>
                <TableCell align="right">
                  <IconButton size="small" onClick={() => setEditing({ id: o.id, status: o.status, trackingNumber: o.trackingNumber || '' })}>
                    <EditIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Dialog open={!!editing} onClose={() => !busy && setEditing(null)} fullWidth maxWidth="xs">
        <DialogTitle>{ADMIN_TEXT.orders.update(editing?.id)}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField select label="Status" value={editing?.status || ''} onChange={(e) => setEditing((s) => ({ ...s, status: e.target.value }))} fullWidth>
              {ORDER_STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
            </TextField>
            <TextField label="Tracking number" value={editing?.trackingNumber || ''} onChange={(e) => setEditing((s) => ({ ...s, trackingNumber: e.target.value }))} fullWidth />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditing(null)} disabled={busy}>{ADMIN_TEXT.common.cancel}</Button>
          <Button onClick={handleSave} variant="contained" disabled={busy}>{ADMIN_TEXT.common.save}</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
};

export default Orders;
