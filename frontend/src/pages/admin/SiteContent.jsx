import { useState } from 'react';
import { Alert, Box, Button, Card, CardContent, CircularProgress, Divider, Stack, Tab, Tabs, TextField, Typography } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import { useSiteContentEditor } from '@/hooks/useSiteContentEditor';
import { ADMIN_TEXT, SITE_CONTENT_SLUGS } from '@/constants/admin.text';
import { FORM_MAP } from '@/components/admin/site-forms';

const SiteContent = () => {
  const [activeSlug, setActiveSlug] = useState(SITE_CONTENT_SLUGS[0].id);
  const editor = useSiteContentEditor(activeSlug);
  const renderForm = FORM_MAP[activeSlug];

  return (
    <Stack spacing={2}>
      <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: "1.5rem", md: "2.125rem" } }}>{ADMIN_TEXT.siteContent.title}</Typography>
      <Tabs value={activeSlug} onChange={(_, v) => setActiveSlug(v)} variant="scrollable" scrollButtons="auto">
        {SITE_CONTENT_SLUGS.map((s) => <Tab key={s.id} value={s.id} label={s.label} />)}
      </Tabs>
      {editor.error && <Alert severity="error" onClose={() => editor.setError(null)}>{editor.error}</Alert>}
      {editor.info && <Alert severity="success" onClose={() => editor.setInfo(null)}>{editor.info}</Alert>}
      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          {editor.loading ? (
            <Box sx={{ display: 'grid', placeItems: 'center', py: 6 }}><CircularProgress /></Box>
          ) : (
            <Stack spacing={3}>
              <TextField label={ADMIN_TEXT.siteContent.sectionTitle} value={editor.title} onChange={(e) => editor.setTitle(e.target.value)} fullWidth size="small" />
              <Divider />
              {renderForm ? renderForm(editor.content, editor.setContent) : null}
              <Stack direction="row" justifyContent="flex-end">
                <Button variant="contained" startIcon={<SaveIcon />} onClick={editor.save} disabled={editor.busy}>
                  {editor.busy ? ADMIN_TEXT.siteContent.saving : ADMIN_TEXT.siteContent.save}
                </Button>
              </Stack>
            </Stack>
          )}
        </CardContent>
      </Card>
    </Stack>
  );
};

export default SiteContent;
