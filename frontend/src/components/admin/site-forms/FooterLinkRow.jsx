import { Stack, TextField, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const FooterLinkRow = ({ link, onUpdate, onRemove }) => (
  <Stack direction="row" spacing={1} alignItems="center">
    <TextField label="Label" size="small" value={link.label} onChange={(e) => onUpdate('label', e.target.value)} sx={{ flex: 1 }} />
    <TextField label="URL" size="small" value={link.href} onChange={(e) => onUpdate('href', e.target.value)} sx={{ flex: 2 }} />
    <IconButton size="small" color="error" onClick={onRemove}><DeleteIcon fontSize="small" /></IconButton>
  </Stack>
);

export default FooterLinkRow;
