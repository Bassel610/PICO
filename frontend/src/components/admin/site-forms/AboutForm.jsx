import { Stack, TextField } from '@mui/material';

const AboutForm = ({ content, onChange }) => {
  const setField = (field, multi) => (e) => onChange({ ...content, [field]: e.target.value });
  return (
    <Stack spacing={3}>
      <TextField label="Page Title" fullWidth value={content.title || ''} onChange={setField('title')} />
      <TextField label="Introduction" fullWidth multiline minRows={3} value={content.intro || ''} onChange={setField('intro')} />
      <TextField label="Our Mission" fullWidth multiline minRows={3} value={content.mission || ''} onChange={setField('mission')} />
      <TextField label="Our Story" fullWidth multiline minRows={4} value={content.story || ''} onChange={setField('story')} />
    </Stack>
  );
};

export default AboutForm;
