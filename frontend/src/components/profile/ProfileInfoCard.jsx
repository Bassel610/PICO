import { Card, CardContent, Stack } from '@mui/material';
import SectionTitle from '@/atoms/SectionTitle';
import { PROFILE_TEXT } from '@/constants/profile.text';
import ProfileEditActions from './ProfileEditActions';
import ProfileFields from './ProfileFields';

const ProfileInfoCard = ({ data, isEditing, isLoading, onEdit, onCancel, onSave, onChange }) => (
  <Card sx={{ borderRadius: 3 }}>
    <CardContent sx={{ p: 4 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <SectionTitle>{PROFILE_TEXT.personalInfo}</SectionTitle>
        <ProfileEditActions
          isEditing={isEditing}
          isLoading={isLoading}
          onEdit={onEdit}
          onCancel={onCancel}
          onSave={onSave}
        />
      </Stack>
      <ProfileFields data={data} disabled={!isEditing || isLoading} onChange={onChange} />
    </CardContent>
  </Card>
);

export default ProfileInfoCard;
