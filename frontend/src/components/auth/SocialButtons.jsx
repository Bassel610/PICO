import { Stack } from '@mui/material';
import OutlinedBrandButton from '@/atoms/OutlinedBrandButton';
import { SOCIAL_PROVIDERS } from '@/constants/auth.options';

const renderButton = ({ id, label, Icon, full }, onClick, disabled) => (
  <OutlinedBrandButton
    key={id}
    startIcon={<Icon />}
    onClick={() => onClick(id)}
    disabled={disabled}
    sx={full ? undefined : { flex: 1 }}
  >
    {label}
  </OutlinedBrandButton>
);

const SocialButtons = ({ onSocial, disabled }) => {
  const [first, ...rest] = SOCIAL_PROVIDERS;
  return (
    <Stack spacing={2}>
      {renderButton(first, onSocial, disabled)}
      <Stack direction="row" spacing={2}>
        {rest.map((p) => renderButton(p, onSocial, disabled))}
      </Stack>
    </Stack>
  );
};

export default SocialButtons;
