import { Stack, Button, CircularProgress } from '@mui/material';
import { Edit, Cancel, Save } from '@mui/icons-material';
import { PROFILE_TEXT } from '@/constants/profile.text';

const EDIT_SX = { borderColor: 'var(--color-primary)', color: 'var(--color-primary)', textTransform: 'none' };
const SAVE_SX = { backgroundColor: 'var(--color-primary)', textTransform: 'none' };

const ProfileEditActions = ({ isEditing, isLoading, onEdit, onCancel, onSave }) => {
  if (!isEditing) {
    return (
      <Button variant="outlined" startIcon={<Edit />} onClick={onEdit} sx={EDIT_SX}>
        {PROFILE_TEXT.edit}
      </Button>
    );
  }
  return (
    <Stack direction="row" spacing={1}>
      <Button variant="outlined" startIcon={<Cancel />} onClick={onCancel} disabled={isLoading} sx={{ textTransform: 'none' }}>
        {PROFILE_TEXT.cancel}
      </Button>
      <Button
        variant="contained"
        startIcon={isLoading ? <CircularProgress size={16} /> : <Save />}
        onClick={onSave}
        disabled={isLoading}
        sx={SAVE_SX}
      >
        {isLoading ? PROFILE_TEXT.saving : PROFILE_TEXT.save}
      </Button>
    </Stack>
  );
};

export default ProfileEditActions;
