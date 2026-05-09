import { Stack, TextField } from '@mui/material';

const ContactForm = ({ content, onChange }) => {
  const setField = (field) => (e) => onChange({ ...content, [field]: e.target.value });
  return (
    <Stack spacing={3}>
      <Stack direction="row" spacing={2}>
        <TextField label="Email" fullWidth value={content.email || ''} onChange={setField('email')} />
        <TextField label="Phone" fullWidth value={content.phone || ''} onChange={setField('phone')} />
      </Stack>
      <TextField label="Address" fullWidth multiline minRows={2} value={content.address || ''} onChange={setField('address')} />
      <TextField label="Business Hours" fullWidth value={content.hours || ''} onChange={setField('hours')} placeholder="e.g. Sun–Thu 9am–6pm" />
    </Stack>
  );
};

export default ContactForm;
