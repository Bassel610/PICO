import { useEffect, useState } from 'react';
import { Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { listCategories, createCategory, updateCategory, deleteCategory } from '@/api/categories.api';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import { ADMIN_TEXT } from '@/constants/admin.text';
import { slugify } from '@/lib/slugify';

const EMPTY = { name: '', slug: '', label: '', description: '', image: '', order: 0 };

const Categories = () => {
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  const refresh = async () => {
    try { setError(null); setItems(await listCategories()); }
    catch (e) { setError(e.message); }
  };
  useEffect(() => { refresh(); }, []);

  const handleSave = async () => {
    setBusy(true);
    try {
      const payload = {
        name: editing.name, slug: editing.slug,
        label: editing.label || undefined,
        description: editing.description || undefined,
        image: editing.image || undefined,
        order: Number(editing.order) || 0,
      };
      if (editing.id) await updateCategory(editing.id, payload);
      else await createCategory(payload);
      setEditing(null);
      await refresh();
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  };

  const handleDelete = async () => {
    setBusy(true);
    try { await deleteCategory(deleteTarget.id); setDeleteTarget(null); await refresh(); }
    catch (e) { setError(e.message); }
    finally { setBusy(false); }
  };

  return (
    <Stack spacing={2}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: "1.5rem", md: "2.125rem" } }}>{ADMIN_TEXT.categories.title}</Typography>
        <Button startIcon={<AddIcon />} variant="contained" onClick={() => setEditing(EMPTY)}>{ADMIN_TEXT.categories.new}</Button>
      </Stack>
      {error && <Alert severity="error" onClose={() => setError(null)}>{error}</Alert>}
      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead><TableRow><TableCell>Name</TableCell><TableCell>Slug</TableCell><TableCell>Label</TableCell><TableCell align="right">Order</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
          <TableBody>
            {items.length === 0 && <TableRow><TableCell colSpan={5} sx={{ textAlign: 'center', py: 4 }}><Typography color="text.secondary">{ADMIN_TEXT.categories.empty}</Typography></TableCell></TableRow>}
            {items.map((c) => (
              <TableRow key={c.id}>
                <TableCell sx={{ fontWeight: 500 }}>{c.name}</TableCell>
                <TableCell><code>{c.slug}</code></TableCell>
                <TableCell>{c.label || '—'}</TableCell>
                <TableCell align="right">{c.order ?? 0}</TableCell>
                <TableCell align="right">
                  <IconButton size="small" onClick={() => setEditing(c)}><EditIcon fontSize="small" /></IconButton>
                  <IconButton size="small" color="error" onClick={() => setDeleteTarget(c)}><DeleteIcon fontSize="small" /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Dialog open={!!editing} onClose={() => !busy && setEditing(null)} fullWidth maxWidth="sm">
        <DialogTitle>{editing?.id ? ADMIN_TEXT.categories.edit : ADMIN_TEXT.categories.new}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField label="Name" value={editing?.name || ''} onChange={(e) => { const name = e.target.value; setEditing((s) => ({ ...s, name, slug: s.id ? s.slug : slugify(name) })); }} required fullWidth />
            <TextField label="Slug" helperText={ADMIN_TEXT.categories.slugHint} value={editing?.slug || ''} onChange={(e) => setEditing((s) => ({ ...s, slug: e.target.value }))} required fullWidth />
            <TextField label="Label (optional)" value={editing?.label || ''} onChange={(e) => setEditing((s) => ({ ...s, label: e.target.value }))} fullWidth />
            <TextField label="Description" multiline minRows={2} value={editing?.description || ''} onChange={(e) => setEditing((s) => ({ ...s, description: e.target.value }))} fullWidth />
            <TextField label="Image URL" value={editing?.image || ''} onChange={(e) => setEditing((s) => ({ ...s, image: e.target.value }))} fullWidth />
            <TextField label="Order" type="number" value={editing?.order ?? 0} onChange={(e) => setEditing((s) => ({ ...s, order: e.target.value }))} fullWidth />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditing(null)} disabled={busy}>{ADMIN_TEXT.common.cancel}</Button>
          <Button onClick={handleSave} variant="contained" disabled={busy || !editing?.name || !editing?.slug}>{ADMIN_TEXT.common.save}</Button>
        </DialogActions>
      </Dialog>
      <ConfirmDialog
        open={!!deleteTarget}
        title={ADMIN_TEXT.categories.deleteTitle}
        message={ADMIN_TEXT.categories.confirmDelete(deleteTarget?.name)}
        confirmLabel={ADMIN_TEXT.common.delete}
        confirmColor="error"
        busy={busy}
        onClose={() => !busy && setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </Stack>
  );
};

export default Categories;
