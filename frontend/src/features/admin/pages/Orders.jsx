import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import { listOrders, updateOrder } from '@/api/admin.api';

const STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'];

const STATUS_COLOR = {
  pending: 'default',
  confirmed: 'info',
  processing: 'warning',
  shipped: 'primary',
  delivered: 'success',
  cancelled: 'error',
  refunded: 'secondary',
};

const formatDate = (createdAt) => {
  if (!createdAt) return '—';
  const d = createdAt._seconds ? new Date(createdAt._seconds * 1000) : new Date(createdAt);
  return d.toLocaleDateString();
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  const refresh = async (filter = statusFilter) => {
    setLoading(true);
    try {
      const { items } = await listOrders({ status: filter || undefined, limit: 100 });
      setOrders(items);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh(statusFilter);
  }, [statusFilter]);

  const handleSave = async () => {
    setBusy(true);
    try {
      await updateOrder(editing.id, {
        status: editing.status,
        trackingNumber: editing.trackingNumber || undefined,
      });
      setEditing(null);
      await refresh();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Stack spacing={2}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" alignItems={{ sm: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Orders
        </Typography>
        <TextField
          select
          size="small"
          label="Status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          sx={{ minWidth: 200 }}
        >
          <MenuItem value="">All statuses</MenuItem>
          {STATUSES.map((s) => (
            <MenuItem key={s} value={s}>{s}</MenuItem>
          ))}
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
            {loading && (
              <TableRow>
                <TableCell colSpan={7} sx={{ textAlign: 'center', py: 4 }}>
                  <Typography color="text.secondary">Loading…</Typography>
                </TableCell>
              </TableRow>
            )}
            {!loading && orders.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} sx={{ textAlign: 'center', py: 4 }}>
                  <Typography color="text.secondary">No orders.</Typography>
                </TableCell>
              </TableRow>
            )}
            {orders.map((o) => (
              <TableRow key={o.id}>
                <TableCell sx={{ fontFamily: 'monospace' }}>{o.id}</TableCell>
                <TableCell>{formatDate(o.createdAt)}</TableCell>
                <TableCell>
                  <Typography variant="body2">{o.shipping?.email || o.userId}</Typography>
                </TableCell>
                <TableCell>{o.items?.length ?? 0}</TableCell>
                <TableCell align="right">${Number(o.total ?? 0).toFixed(2)}</TableCell>
                <TableCell align="center">
                  <Chip size="small" label={o.status} color={STATUS_COLOR[o.status] || 'default'} />
                </TableCell>
                <TableCell align="right">
                  <IconButton
                    size="small"
                    onClick={() => setEditing({ id: o.id, status: o.status, trackingNumber: o.trackingNumber || '' })}
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={!!editing} onClose={() => !busy && setEditing(null)} fullWidth maxWidth="xs">
        <DialogTitle>Update order {editing?.id}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              select
              label="Status"
              value={editing?.status || ''}
              onChange={(e) => setEditing((s) => ({ ...s, status: e.target.value }))}
              fullWidth
            >
              {STATUSES.map((s) => (
                <MenuItem key={s} value={s}>{s}</MenuItem>
              ))}
            </TextField>
            <TextField
              label="Tracking number"
              value={editing?.trackingNumber || ''}
              onChange={(e) => setEditing((s) => ({ ...s, trackingNumber: e.target.value }))}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditing(null)} disabled={busy}>Cancel</Button>
          <Button onClick={handleSave} variant="contained" disabled={busy}>Save</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
