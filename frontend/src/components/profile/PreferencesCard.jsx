import { Card, CardContent, Stack } from '@mui/material';
import { Email, Notifications } from '@mui/icons-material';
import SectionTitle from '@/atoms/SectionTitle';
import { PROFILE_TEXT } from '@/constants/profile.text';
import PreferenceRow from './PreferenceRow';

const PreferencesCard = ({ prefs, disabled, onChange }) => (
  <Card sx={{ borderRadius: 3, mt: 3 }}>
    <CardContent sx={{ p: 4 }}>
      <SectionTitle sx={{ mb: 3 }}>{PROFILE_TEXT.preferences}</SectionTitle>
      <Stack spacing={2}>
        <PreferenceRow
          icon={Email}
          title={PROFILE_TEXT.newsletter.label}
          body={PROFILE_TEXT.newsletter.body}
          checked={prefs.newsletter}
          onChange={(v) => onChange('newsletter', v)}
          disabled={disabled}
        />
        <PreferenceRow
          icon={Notifications}
          title={PROFILE_TEXT.notifications.label}
          body={PROFILE_TEXT.notifications.body}
          checked={prefs.notifications}
          onChange={(v) => onChange('notifications', v)}
          disabled={disabled}
        />
      </Stack>
    </CardContent>
  </Card>
);

export default PreferencesCard;
