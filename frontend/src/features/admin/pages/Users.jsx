import { useEffect, useState } from 'react';
import {
  Alert,
  Avatar,
  Chip,
  Paper,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { listUsers, updateUser } from '@/api/admin.api';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pendingUid, setPendingUid] = useState(null);

  const refresh = async (q) => {
    setLoading(true);
    try {
      const { items } = await listUsers({ limit: 100, search: q || undefined });
      setUsers(items);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => refresh(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  const toggle = async (uid, field, value) => {
    setPendingUid(uid);
    try {
      const updated = await updateUser(uid, { [field]: value });
      setUsers((prev) => prev.map((u) => (u.id === uid ? { ...u, ...updated } : u)));
    } catch (e) {
      setError(e.message);
    } finally {
      setPendingUid(null);
    }
  };

  return (
    <Stack spacing={2}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" alignItems={{ sm: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Users
        </Typography>
        <TextField
          size="small"
          placeholder="Search by email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{ startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} /> }}
        />
      </Stack>

      {error && <Alert severity="error" onClose={() => setError(null)}>{error}</Alert>}

      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell />
              <TableCell>Email</TableCell>
              <TableCell>Name</TableCell>
              <TableCell align="center">Admin</TableCell>
              <TableCell align="center">Disabled</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell colSpan={5} sx={{ textAlign: 'center', py: 4 }}>
                  <Typography color="text.secondary">Loading…</Typography>
                </TableCell>
              </TableRow>
            )}
            {!loading && users.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} sx={{ textAlign: 'center', py: 4 }}>
                  <Typography color="text.secondary">No users match.</Typography>
                </TableCell>
              </TableRow>
            )}
            {users.map((u) => (
              <TableRow key={u.id}>
                <TableCell sx={{ width: 60 }}>
                  <Avatar src={u.avatar} alt={u.email}>
                    {u.email?.[0]?.toUpperCase()}
                  </Avatar>
                </TableCell>
                <TableCell>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography variant="body2">{u.email}</Typography>
                    {u.isAdmin && <Chip size="small" label="admin" color="primary" />}
                  </Stack>
                </TableCell>
                <TableCell>
                  {[u.firstName, u.lastName].filter(Boolean).join(' ') || '—'}
                </TableCell>
                <TableCell align="center">
                  <Switch
                    checked={!!u.isAdmin}
                    disabled={pendingUid === u.id}
                    onChange={(e) => toggle(u.id, 'isAdmin', e.target.checked)}
                  />
                </TableCell>
                <TableCell align="center">
                  <Switch
                    checked={!!u.disabled}
                    disabled={pendingUid === u.id}
                    onChange={(e) => toggle(u.id, 'disabled', e.target.checked)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Stack>
  );
}
