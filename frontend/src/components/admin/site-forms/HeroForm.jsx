import { Stack, TextField } from '@mui/material';

const HeroForm = ({ content, onChange }) => {
  const setField = (field) => (e) => onChange({ ...content, [field]: e.target.value });
  return (
    <Stack spacing={3}>
      <TextField label="Headline" fullWidth value={content.headline || ''} onChange={setField('headline')} />
      <TextField label="Sub-headline" fullWidth multiline minRows={2} value={content.subheadline || ''} onChange={setField('subheadline')} />
      <Stack direction="row" spacing={2}>
        <TextField label="CTA Button Text" fullWidth value={content.ctaText || ''} onChange={setField('ctaText')} />
        <TextField label="CTA Button Link" fullWidth value={content.ctaLink || ''} onChange={setField('ctaLink')} />
      </Stack>
      <TextField label="Background Image URL (optional)" fullWidth value={content.backgroundImage || ''} onChange={setField('backgroundImage')} />
    </Stack>
  );
};

export default HeroForm;
