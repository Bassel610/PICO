import { useEffect, useMemo, useState } from 'react';
import { Alert, Avatar, Button, Chip, IconButton, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import { listProducts, createProduct, updateProduct, deleteProduct } from '@/api/products.api';
import { listCategories } from '@/api/categories.api';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import ProductFormDialog from '@/components/admin/ProductFormDialog';
import { ADMIN_TEXT } from '@/constants/admin.text';

const EMPTY = {
  name: '', category: '', price: 0, originalPrice: 0,
  image: '', description: '', inStock: true, stockQuantity: 0,
  weight: '', origin: '',
};
const num = (v) => (v === '' || v == null ? 0 : Number(v));

const buildPayload = (editing) => ({
  name: editing.name, category: editing.category,
  price: num(editing.price),
  originalPrice: num(editing.originalPrice) || undefined,
  image: editing.image,
  description: editing.description || undefined,
  inStock: !!editing.inStock,
  stockQuantity: Math.max(0, Math.floor(num(editing.stockQuantity))),
  weight: editing.weight || undefined,
  origin: editing.origin || undefined,
});

const Products = () => {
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
      setProducts(list); setCategories(cats);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { refresh(); }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return products;
    return products.filter((p) => p.name?.toLowerCase().includes(q) || p.category?.toLowerCase().includes(q));
  }, [products, search]);

  const handleSave = async () => {
    setBusy(true);
    try {
      const payload = buildPayload(editing);
      if (editing.id) await updateProduct(editing.id, payload);
      else await createProduct(payload);
      setEditing(null);
      await refresh();
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  };

  const handleDelete = async () => {
    setBusy(true);
    try { await deleteProduct(deleteTarget.id); setDeleteTarget(null); await refresh(); }
    catch (e) { setError(e.message); }
    finally { setBusy(false); }
  };

  return (
    <Stack spacing={2}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" alignItems={{ sm: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: "1.5rem", md: "2.125rem" } }}>{ADMIN_TEXT.products.title}</Typography>
        <Stack direction="row" spacing={1}>
          <TextField size="small" placeholder={ADMIN_TEXT.products.search} value={search} onChange={(e) => setSearch(e.target.value)} InputProps={{ startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} /> }} />
          <Button startIcon={<AddIcon />} variant="contained" onClick={() => setEditing(EMPTY)}>{ADMIN_TEXT.products.new}</Button>
        </Stack>
      </Stack>
      {error && <Alert severity="error" onClose={() => setError(null)}>{error}</Alert>}
      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead><TableRow><TableCell /><TableCell>Name</TableCell><TableCell>Category</TableCell><TableCell align="right">Price</TableCell><TableCell align="right">Stock</TableCell><TableCell align="center">Status</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
          <TableBody>
            {loading && <TableRow><TableCell colSpan={7} sx={{ textAlign: 'center', py: 4 }}><Typography color="text.secondary">{ADMIN_TEXT.products.loading}</Typography></TableCell></TableRow>}
            {!loading && filtered.length === 0 && <TableRow><TableCell colSpan={7} sx={{ textAlign: 'center', py: 4 }}><Typography color="text.secondary">{ADMIN_TEXT.products.noMatch}</Typography></TableCell></TableRow>}
            {filtered.map((p) => (
              <TableRow key={p.id}>
                <TableCell sx={{ width: 60 }}><Avatar src={p.image} alt={p.name} variant="rounded" sx={{ width: 44, height: 44 }} /></TableCell>
                <TableCell>{p.name}</TableCell>
                <TableCell>{p.category}</TableCell>
                <TableCell align="right">${Number(p.price ?? 0).toFixed(2)}</TableCell>
                <TableCell align="right">{p.stockQuantity ?? 0}</TableCell>
                <TableCell align="center"><Chip size="small" label={p.inStock ? ADMIN_TEXT.products.inStock : ADMIN_TEXT.products.outOfStock} color={p.inStock ? 'success' : 'default'} /></TableCell>
                <TableCell align="right">
                  <IconButton size="small" onClick={() => setEditing(p)}><EditIcon fontSize="small" /></IconButton>
                  <IconButton size="small" color="error" onClick={() => setDeleteTarget(p)}><DeleteIcon fontSize="small" /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <ProductFormDialog open={!!editing} editing={editing} setEditing={setEditing} categories={categories} onSave={handleSave} busy={busy} />
      <ConfirmDialog
        open={!!deleteTarget}
        title={ADMIN_TEXT.products.deleteTitle}
        message={ADMIN_TEXT.products.confirmDelete(deleteTarget?.name)}
        confirmLabel={ADMIN_TEXT.common.delete}
        confirmColor="error"
        busy={busy}
        onClose={() => !busy && setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </Stack>
  );
};

export default Products;
