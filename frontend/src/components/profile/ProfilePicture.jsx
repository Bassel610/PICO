import { Box, Avatar, IconButton, Typography, Card, CardContent } from '@mui/material';
import { PhotoCamera } from '@mui/icons-material';
import { PROFILE_TEXT } from '@/constants/profile.text';

const AVATAR_SX = { width: 120, height: 120, fontSize: '2rem', border: '4px solid var(--color-primary)' };
const CAM_SX = {
  position: 'absolute', bottom: 0, right: 0, width: 40, height: 40,
  backgroundColor: 'var(--color-primary)', color: 'white',
  '&:hover': { backgroundColor: 'var(--color-primary-dark)' },
};

const ProfilePicture = ({ user, onAvatarChange }) => (
  <Card sx={{ borderRadius: 3 }}>
    <CardContent sx={{ textAlign: 'center', p: 4 }}>
      <Box sx={{ position: 'relative', display: 'inline-block', mb: 3 }}>
        <Avatar src={user.avatar} alt={`${user.firstName} ${user.lastName}`} sx={AVATAR_SX}>
          {user.firstName?.[0]}{user.lastName?.[0]}
        </Avatar>
        <IconButton onClick={onAvatarChange} sx={CAM_SX}><PhotoCamera /></IconButton>
      </Box>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
        {user.firstName} {user.lastName}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{user.email}</Typography>
      {user.createdAt && (
        <Typography variant="caption" color="text.secondary">
          {PROFILE_TEXT.memberSince} {new Date(user.createdAt).toLocaleDateString()}
        </Typography>
      )}
    </CardContent>
  </Card>
);

export default ProfilePicture;
