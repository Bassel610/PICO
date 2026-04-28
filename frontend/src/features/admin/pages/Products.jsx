import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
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
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import {
  listProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '@/api/products.api';
import { listCategories } from '@/api/categories.api';
import ConfirmDialog from '../components/ConfirmDialog';

const EMPTY = {
  name: '',
  category: '',
  price: 0,
  originalPrice: 0,
  image: '',
  description: '',
  inStock: true,
  stockQuantity: 0,
  weight: '',
  origin: '',
};

const num = (v) => (v === '' || v == null ? 0 : Number(v));

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    setLoading(true);
    try {
      const [{ products: list }, cats] = await Promise.all([listProducts({ limit: 200 }), listCategories()]);
      setProducts(list);
      setCategories(cats);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return products;
    return products.filter(
      (p) => p.name?.toLowerCase().includes(q) || p.category?.toLowerCase().includes(q)
    );
  }, [products, search]);

  const handleSave = async () => {
    setBusy(true);
    try {
      const payload = {
        name: editing.name,
        category: editing.category,
        price: num(editing.price),
        originalPrice: num(editing.originalPrice) || undefined,
        image: editing.image,
        description: editing.description || undefined,
        inStock: !!editing.inStock,
        stockQuantity: Math.max(0, Math.floor(num(editing.stockQuantity))),
        weight: editing.weight || undefined,
        origin: editing.origin || undefined,
      };
      if (editing.id) await updateProduct(editing.id, payload);
      else await createProduct(payload);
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
      await deleteProduct(deleteTarget.id);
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
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" alignItems={{ sm: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Products
        </Typography>
        <Stack direction="row" spacing={1}>
          <TextField
            size="small"
            placeholder="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{ startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} /> }}
          />
          <Button
            startIcon={<AddIcon />}
            variant="contained"
            onClick={() => setEditing(EMPTY)}
          >
            New product
          </Button>
        </Stack>
      </Stack>

      {error && <Alert severity="error" onClose={() => setError(null)}>{error}</Alert>}

      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell />
              <TableCell>Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="right">Stock</TableCell>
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
            {!loading && filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} sx={{ textAlign: 'center', py: 4 }}>
                  <Typography color="text.secondary">No products match.</Typography>
                </TableCell>
              </TableRow>
            )}
            {filtered.map((p) => (
              <TableRow key={p.id}>
                <TableCell sx={{ width: 60 }}>
                  <Avatar src={p.image} alt={p.name} variant="rounded" sx={{ width: 44, height: 44 }} />
                </TableCell>
                <TableCell>{p.name}</TableCell>
                <TableCell>{p.category}</TableCell>
                <TableCell align="right">${Number(p.price ?? 0).toFixed(2)}</TableCell>
                <TableCell align="right">{p.stockQuantity ?? 0}</TableCell>
                <TableCell align="center">
                  <Chip
                    size="small"
                    label={p.inStock ? 'In stock' : 'Out'}
                    color={p.inStock ? 'success' : 'default'}
                  />
                </TableCell>
                <TableCell align="right">
                  <IconButton size="small" onClick={() => setEditing(p)}>
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" color="error" onClick={() => setDeleteTarget(p)}>
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={!!editing} onClose={() => !busy && setEditing(null)} fullWidth maxWidth="md">
        <DialogTitle>{editing?.id ? 'Edit product' : 'New product'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0 }}>
            <Grid item xs={12} md={8}>
              <TextField
                label="Name"
                value={editing?.name || ''}
                onChange={(e) => setEditing((s) => ({ ...s, name: e.target.value }))}
                required
                fullWidth
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                select
                label="Category"
                value={editing?.category || ''}
                onChange={(e) => setEditing((s) => ({ ...s, category: e.target.value }))}
                required
                fullWidth
              >
                {categories.map((c) => (
                  <MenuItem key={c.id} value={c.name}>
                    {c.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={6} md={3}>
              <TextField
                label="Price"
                type="number"
                value={editing?.price ?? 0}
                onChange={(e) => setEditing((s) => ({ ...s, price: e.target.value }))}
                fullWidth
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <TextField
                label="Original price"
                type="number"
                value={editing?.originalPrice ?? 0}
                onChange={(e) => setEditing((s) => ({ ...s, originalPrice: e.target.value }))}
                fullWidth
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <TextField
                label="Stock"
                type="number"
                value={editing?.stockQuantity ?? 0}
                onChange={(e) => setEditing((s) => ({ ...s, stockQuantity: e.target.value }))}
                fullWidth
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <TextField
                select
                label="Availability"
                value={editing?.inStock ? 'yes' : 'no'}
                onChange={(e) => setEditing((s) => ({ ...s, inStock: e.target.value === 'yes' }))}
                fullWidth
              >
                <MenuItem value="yes">In stock</MenuItem>
                <MenuItem value="no">Out of stock</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Image URL"
                value={editing?.image || ''}
                onChange={(e) => setEditing((s) => ({ ...s, image: e.target.value }))}
                required
                fullWidth
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Weight"
                value={editing?.weight || ''}
                onChange={(e) => setEditing((s) => ({ ...s, weight: e.target.value }))}
                fullWidth
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Origin"
                value={editing?.origin || ''}
                onChange={(e) => setEditing((s) => ({ ...s, origin: e.target.value }))}
                fullWidth
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Description"
                multiline
                minRows={3}
                value={editing?.description || ''}
                onChange={(e) => setEditing((s) => ({ ...s, description: e.target.value }))}
                fullWidth
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditing(null)} disabled={busy}>Cancel</Button>
          <Button
            onClick={handleSave}
            variant="contained"
            disabled={busy || !editing?.name || !editing?.category || !editing?.image}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete product"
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
