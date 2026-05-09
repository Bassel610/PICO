import { Stack, TextField } from '@mui/material';

const TextPageForm = ({ content, onChange, label = 'Content' }) => {
  const setField = (field) => (e) => onChange({ ...content, [field]: e.target.value });
  return (
    <Stack spacing={3}>
      <TextField label="Page Title" fullWidth value={content.title || ''} onChange={setField('title')} />
      <TextField label={label} fullWidth multiline minRows={12} value={content.body || ''} onChange={setField('body')} placeholder="Write content here. You can use plain text or markdown." />
    </Stack>
  );
};

export default TextPageForm;
