import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Grid, TextField, MenuItem } from '@mui/material';
import { ADMIN_TEXT } from '@/constants/admin.text';

const fieldSetter = (setEditing, field) => (e) => setEditing((s) => ({ ...s, [field]: e.target.value }));

const ProductFormDialog = ({ open, editing, setEditing, categories, onSave, busy }) => (
  <Dialog open={open} onClose={() => !busy && setEditing(null)} fullWidth maxWidth="md">
    <DialogTitle>{editing?.id ? ADMIN_TEXT.products.edit : ADMIN_TEXT.products.new}</DialogTitle>
    <DialogContent>
      <Grid container spacing={2} sx={{ mt: 0 }}>
        <Grid item xs={12} md={8}><TextField label="Name" value={editing?.name || ''} onChange={fieldSetter(setEditing, 'name')} required fullWidth /></Grid>
        <Grid item xs={12} md={4}>
          <TextField select label="Category" value={editing?.category || ''} onChange={fieldSetter(setEditing, 'category')} required fullWidth>
            {(categories || []).map((c) => <MenuItem key={c.id} value={c.name}>{c.name}</MenuItem>)}
          </TextField>
        </Grid>
        <Grid item xs={6} md={3}><TextField label="Price" type="number" value={editing?.price ?? 0} onChange={fieldSetter(setEditing, 'price')} fullWidth /></Grid>
        <Grid item xs={6} md={3}><TextField label="Original price" type="number" value={editing?.originalPrice ?? 0} onChange={fieldSetter(setEditing, 'originalPrice')} fullWidth /></Grid>
        <Grid item xs={6} md={3}><TextField label="Stock" type="number" value={editing?.stockQuantity ?? 0} onChange={fieldSetter(setEditing, 'stockQuantity')} fullWidth /></Grid>
        <Grid item xs={6} md={3}>
          <TextField select label="Availability" value={editing?.inStock ? 'yes' : 'no'} onChange={(e) => setEditing((s) => ({ ...s, inStock: e.target.value === 'yes' }))} fullWidth>
            <MenuItem value="yes">In stock</MenuItem>
            <MenuItem value="no">Out of stock</MenuItem>
          </TextField>
        </Grid>
        <Grid item xs={12}><TextField label="Image URL" value={editing?.image || ''} onChange={fieldSetter(setEditing, 'image')} required fullWidth /></Grid>
        <Grid item xs={6}><TextField label="Weight" value={editing?.weight || ''} onChange={fieldSetter(setEditing, 'weight')} fullWidth /></Grid>
        <Grid item xs={6}><TextField label="Origin" value={editing?.origin || ''} onChange={fieldSetter(setEditing, 'origin')} fullWidth /></Grid>
        <Grid item xs={12}><TextField label="Description" multiline minRows={3} value={editing?.description || ''} onChange={fieldSetter(setEditing, 'description')} fullWidth /></Grid>
      </Grid>
    </DialogContent>
    <DialogActions>
      <Button onClick={() => setEditing(null)} disabled={busy}>{ADMIN_TEXT.common.cancel}</Button>
      <Button onClick={onSave} variant="contained" disabled={busy || !editing?.name || !editing?.category || !editing?.image}>{ADMIN_TEXT.common.save}</Button>
    </DialogActions>
  </Dialog>
);

export default ProductFormDialog;
