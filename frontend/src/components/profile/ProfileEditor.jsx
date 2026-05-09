import { Box, Grid, Typography } from '@mui/material';
import { useMainContext } from '@/store/MainContext';
import { useProfileEditor } from '@/hooks/useProfileEditor';
import FormHeader from '@/atoms/FormHeader';
import ErrorAlert from '@/atoms/ErrorAlert';
import SuccessAlert from '@/atoms/SuccessAlert';
import { PROFILE_TEXT } from '@/constants/profile.text';
import ProfilePicture from './ProfilePicture';
import ProfileInfoCard from './ProfileInfoCard';
import PreferencesCard from './PreferencesCard';

const Profile = () => {
  const { user, setUser } = useMainContext();
  const editor = useProfileEditor(user, setUser);

  if (!user) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h6" color="text.secondary">{PROFILE_TEXT.loginRequired}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', p: 3 }}>
      <FormHeader title={PROFILE_TEXT.pageTitle} subtitle={PROFILE_TEXT.pageSubtitle} />
      <ErrorAlert>{editor.error}</ErrorAlert>
      <SuccessAlert>{editor.success}</SuccessAlert>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <ProfilePicture user={user} onAvatarChange={() => {}} />
        </Grid>
        <Grid item xs={12} md={8}>
          <ProfileInfoCard
            data={editor.data}
            isEditing={editor.isEditing}
            isLoading={editor.isLoading}
            onEdit={editor.start}
            onCancel={editor.cancel}
            onSave={editor.save}
            onChange={editor.setField}
          />
          <PreferencesCard prefs={editor.prefs} disabled={editor.isLoading} onChange={editor.setPref} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Profile;
