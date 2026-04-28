import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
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
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import {
  listCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '@/api/categories.api';
import ConfirmDialog from '../components/ConfirmDialog';

const EMPTY = { name: '', slug: '', label: '', description: '', image: '', order: 0 };

const slugify = (s) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-\s]/g, '')
    .replace(/\s+/g, '-');

export default function Categories() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null); // null | EMPTY | existing
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  const refresh = async () => {
    try {
      setError(null);
      setItems(await listCategories());
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleSave = async () => {
    setBusy(true);
    try {
      const payload = {
        name: editing.name,
        slug: editing.slug,
        label: editing.label || undefined,
        description: editing.description || undefined,
        image: editing.image || undefined,
        order: Number(editing.order) || 0,
      };
      if (editing.id) await updateCategory(editing.id, payload);
      else await createCategory(payload);
      setEditing(null);
      await refresh();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    setBusy(true);
    try {
      await deleteCategory(deleteTarget.id);
      setDeleteTarget(null);
      await refresh();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Stack spacing={2}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Categories
        </Typography>
        <Button startIcon={<AddIcon />} variant="contained" onClick={() => setEditing(EMPTY)}>
          New category
        </Button>
      </Stack>

      {error && <Alert severity="error" onClose={() => setError(null)}>{error}</Alert>}

      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Slug</TableCell>
              <TableCell>Label</TableCell>
              <TableCell align="right">Order</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} sx={{ textAlign: 'center', py: 4 }}>
                  <Typography color="text.secondary">No categories yet — add one.</Typography>
                </TableCell>
              </TableRow>
            )}
            {items.map((c) => (
              <TableRow key={c.id}>
                <TableCell sx={{ fontWeight: 500 }}>{c.name}</TableCell>
                <TableCell><code>{c.slug}</code></TableCell>
                <TableCell>{c.label || '—'}</TableCell>
                <TableCell align="right">{c.order ?? 0}</TableCell>
                <TableCell align="right">
                  <IconButton size="small" onClick={() => setEditing(c)}>
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" color="error" onClick={() => setDeleteTarget(c)}>
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={!!editing} onClose={() => !busy && setEditing(null)} fullWidth maxWidth="sm">
        <DialogTitle>{editing?.id ? 'Edit category' : 'New category'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Name"
              value={editing?.name || ''}
              onChange={(e) => {
                const name = e.target.value;
                setEditing((s) => ({ ...s, name, slug: s.id ? s.slug : slugify(name) }));
              }}
              required
              fullWidth
            />
            <TextField
              label="Slug"
              helperText="Lowercase, hyphen-separated"
              value={editing?.slug || ''}
              onChange={(e) => setEditing((s) => ({ ...s, slug: e.target.value }))}
              required
              fullWidth
            />
            <TextField
              label="Label (optional)"
              value={editing?.label || ''}
              onChange={(e) => setEditing((s) => ({ ...s, label: e.target.value }))}
              fullWidth
            />
            <TextField
              label="Description"
              multiline
              minRows={2}
              value={editing?.description || ''}
              onChange={(e) => setEditing((s) => ({ ...s, description: e.target.value }))}
              fullWidth
            />
            <TextField
              label="Image URL"
              value={editing?.image || ''}
              onChange={(e) => setEditing((s) => ({ ...s, image: e.target.value }))}
              fullWidth
            />
            <TextField
              label="Order"
              type="number"
              value={editing?.order ?? 0}
              onChange={(e) => setEditing((s) => ({ ...s, order: e.target.value }))}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditing(null)} disabled={busy}>Cancel</Button>
          <Button
            onClick={handleSave}
            variant="contained"
            disabled={busy || !editing?.name || !editing?.slug}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete category"
        message={`Delete "${deleteTarget?.name}"? This cannot be undone.`}
        confirmLabel="Delete"
        confirmColor="error"
        busy={busy}
        onClose={() => !busy && setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </Stack>
  );
}
