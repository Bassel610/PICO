import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  IconButton,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import { getSiteContent, upsertSiteContent } from '@/api/site-content.api';

const SLUGS = [
  { id: 'footer', label: 'Footer' },
  { id: 'home-hero', label: 'Home Hero' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
  { id: 'privacy', label: 'Privacy' },
  { id: 'terms', label: 'Terms' },
];

// ── Per-slug form components ─────────────────────────────────────────────────

function FooterForm({ content, onChange }) {
  const links = content.links || [];
  const updateLink = (i, field, val) => {
    const next = links.map((l, idx) => (idx === i ? { ...l, [field]: val } : l));
    onChange({ ...content, links: next });
  };
  const addLink = () => onChange({ ...content, links: [...links, { label: '', href: '' }] });
  const removeLink = (i) => onChange({ ...content, links: links.filter((_, idx) => idx !== i) });

  return (
    <Stack spacing={3}>
      <TextField
        label="Tagline"
        fullWidth
        value={content.tagline || ''}
        onChange={(e) => onChange({ ...content, tagline: e.target.value })}
      />
      <TextField
        label="Copyright"
        fullWidth
        value={content.copyright || ''}
        onChange={(e) => onChange({ ...content, copyright: e.target.value })}
      />

      <Box>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
          <Typography variant="subtitle2" fontWeight={600}>Navigation Links</Typography>
          <Button size="small" startIcon={<AddIcon />} onClick={addLink}>Add Link</Button>
        </Stack>
        <Stack spacing={1}>
          {links.map((link, i) => (
            <Stack key={i} direction="row" spacing={1} alignItems="center">
              <TextField
                label="Label"
                size="small"
                value={link.label}
                onChange={(e) => updateLink(i, 'label', e.target.value)}
                sx={{ flex: 1 }}
              />
              <TextField
                label="URL"
                size="small"
                value={link.href}
                onChange={(e) => updateLink(i, 'href', e.target.value)}
                sx={{ flex: 2 }}
              />
              <IconButton size="small" color="error" onClick={() => removeLink(i)}>
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Stack>
          ))}
        </Stack>
      </Box>
    </Stack>
  );
}

function HeroForm({ content, onChange }) {
  return (
    <Stack spacing={3}>
      <TextField
        label="Headline"
        fullWidth
        value={content.headline || ''}
        onChange={(e) => onChange({ ...content, headline: e.target.value })}
      />
      <TextField
        label="Sub-headline"
        fullWidth
        multiline
        minRows={2}
        value={content.subheadline || ''}
        onChange={(e) => onChange({ ...content, subheadline: e.target.value })}
      />
      <Stack direction="row" spacing={2}>
        <TextField
          label="CTA Button Text"
          fullWidth
          value={content.ctaText || ''}
          onChange={(e) => onChange({ ...content, ctaText: e.target.value })}
        />
        <TextField
          label="CTA Button Link"
          fullWidth
          value={content.ctaLink || ''}
          onChange={(e) => onChange({ ...content, ctaLink: e.target.value })}
        />
      </Stack>
      <TextField
        label="Background Image URL (optional)"
        fullWidth
        value={content.backgroundImage || ''}
        onChange={(e) => onChange({ ...content, backgroundImage: e.target.value })}
      />
    </Stack>
  );
}

function AboutForm({ content, onChange }) {
  return (
    <Stack spacing={3}>
      <TextField
        label="Page Title"
        fullWidth
        value={content.title || ''}
        onChange={(e) => onChange({ ...content, title: e.target.value })}
      />
      <TextField
        label="Introduction"
        fullWidth
        multiline
        minRows={3}
        value={content.intro || ''}
        onChange={(e) => onChange({ ...content, intro: e.target.value })}
      />
      <TextField
        label="Our Mission"
        fullWidth
        multiline
        minRows={3}
        value={content.mission || ''}
        onChange={(e) => onChange({ ...content, mission: e.target.value })}
      />
      <TextField
        label="Our Story"
        fullWidth
        multiline
        minRows={4}
        value={content.story || ''}
        onChange={(e) => onChange({ ...content, story: e.target.value })}
      />
    </Stack>
  );
}

function ContactForm({ content, onChange }) {
  return (
    <Stack spacing={3}>
      <Stack direction="row" spacing={2}>
        <TextField
          label="Email"
          fullWidth
          value={content.email || ''}
          onChange={(e) => onChange({ ...content, email: e.target.value })}
        />
        <TextField
          label="Phone"
          fullWidth
          value={content.phone || ''}
          onChange={(e) => onChange({ ...content, phone: e.target.value })}
        />
      </Stack>
      <TextField
        label="Address"
        fullWidth
        multiline
        minRows={2}
        value={content.address || ''}
        onChange={(e) => onChange({ ...content, address: e.target.value })}
      />
      <TextField
        label="Business Hours"
        fullWidth
        value={content.hours || ''}
        onChange={(e) => onChange({ ...content, hours: e.target.value })}
        placeholder="e.g. Sun–Thu 9am–6pm"
      />
    </Stack>
  );
}

function TextPageForm({ content, onChange, label = 'Content' }) {
  return (
    <Stack spacing={3}>
      <TextField
        label="Page Title"
        fullWidth
        value={content.title || ''}
        onChange={(e) => onChange({ ...content, title: e.target.value })}
      />
      <TextField
        label={label}
        fullWidth
        multiline
        minRows={12}
        value={content.body || ''}
        onChange={(e) => onChange({ ...content, body: e.target.value })}
        placeholder="Write content here. You can use plain text or markdown."
      />
    </Stack>
  );
}

const FORM_MAP = {
  footer: (c, onChange) => <FooterForm content={c} onChange={onChange} />,
  'home-hero': (c, onChange) => <HeroForm content={c} onChange={onChange} />,
  about: (c, onChange) => <AboutForm content={c} onChange={onChange} />,
  contact: (c, onChange) => <ContactForm content={c} onChange={onChange} />,
  privacy: (c, onChange) => <TextPageForm content={c} onChange={onChange} label="Privacy Policy Text" />,
  terms: (c, onChange) => <TextPageForm content={c} onChange={onChange} label="Terms of Service Text" />,
};

// ── Main page ────────────────────────────────────────────────────────────────

export default function SiteContent() {
  const [activeSlug, setActiveSlug] = useState(SLUGS[0].id);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState({});
  const [error, setError] = useState(null);
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setInfo(null);
    getSiteContent(activeSlug)
      .then((d) => {
        if (cancelled) return;
        setTitle(d?.title || '');
        setContent(d?.content || {});
      })
      .catch((e) => {
        if (cancelled) return;
        if (e.status === 404) { setTitle(''); setContent({}); }
        else setError(e.message);
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [activeSlug]);

  const handleSave = async () => {
    setBusy(true);
    setError(null);
    setInfo(null);
    try {
      await upsertSiteContent(activeSlug, { title: title || undefined, content });
      setInfo('Saved successfully.');
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const renderForm = FORM_MAP[activeSlug];

  return (
    <Stack spacing={2}>
      <Typography variant="h4" sx={{ fontWeight: 700 }}>Site Content</Typography>

      <Tabs
        value={activeSlug}
        onChange={(_, v) => setActiveSlug(v)}
        variant="scrollable"
        scrollButtons="auto"
      >
        {SLUGS.map((s) => <Tab key={s.id} value={s.id} label={s.label} />)}
      </Tabs>

      {error && <Alert severity="error" onClose={() => setError(null)}>{error}</Alert>}
      {info && <Alert severity="success" onClose={() => setInfo(null)}>{info}</Alert>}

      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          {loading ? (
            <Box sx={{ display: 'grid', placeItems: 'center', py: 6 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Stack spacing={3}>
              <TextField
                label="Section Title (optional)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                fullWidth
                size="small"
              />
              <Divider />
              {renderForm ? renderForm(content, setContent) : null}
              <Stack direction="row" justifyContent="flex-end">
                <Button
                  variant="contained"
                  startIcon={<SaveIcon />}
                  onClick={handleSave}
                  disabled={busy}
                >
                  {busy ? 'Saving…' : 'Save'}
                </Button>
              </Stack>
            </Stack>
          )}
        </CardContent>
      </Card>
    </Stack>
  );
}
