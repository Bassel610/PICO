import { Stack, TextField, Box, Typography, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import FooterLinkRow from './FooterLinkRow';

const FooterForm = ({ content, onChange }) => {
  const links = content.links || [];
  const updateLink = (i, field, val) => onChange({ ...content, links: links.map((l, idx) => idx === i ? { ...l, [field]: val } : l) });
  const addLink = () => onChange({ ...content, links: [...links, { label: '', href: '' }] });
  const removeLink = (i) => onChange({ ...content, links: links.filter((_, idx) => idx !== i) });
  const setField = (field) => (e) => onChange({ ...content, [field]: e.target.value });

  return (
    <Stack spacing={3}>
      <TextField label="Tagline" fullWidth value={content.tagline || ''} onChange={setField('tagline')} />
      <TextField label="Copyright" fullWidth value={content.copyright || ''} onChange={setField('copyright')} />
      <Box>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
          <Typography variant="subtitle2" fontWeight={600}>Navigation Links</Typography>
          <Button size="small" startIcon={<AddIcon />} onClick={addLink}>Add Link</Button>
        </Stack>
        <Stack spacing={1}>
          {links.map((link, i) => (
            <FooterLinkRow key={i} link={link} onUpdate={(field, val) => updateLink(i, field, val)} onRemove={() => removeLink(i)} />
          ))}
        </Stack>
      </Box>
    </Stack>
  );
};

export default FooterForm;
