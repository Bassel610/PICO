import { Box } from '@mui/material';
import { ErrorOutline, CheckCircleOutline, WarningAmberOutlined, InfoOutlined } from '@mui/icons-material';

const ICONS = {
  error: ErrorOutline,
  success: CheckCircleOutline,
  warning: WarningAmberOutlined,
  info: InfoOutlined,
};

const SX = (color) => ({
  flexShrink: 0,
  width: 34,
  height: 34,
  borderRadius: '50%',
  display: 'grid',
  placeItems: 'center',
  background: `${color}1A`,
  color,
  boxShadow: `inset 0 0 0 1px ${color}33`,
});

const NoticeBadge = ({ severity, color }) => {
  const Icon = ICONS[severity] || InfoOutlined;
  return (
    <Box sx={SX(color)}>
      <Icon sx={{ fontSize: 18 }} />
    </Box>
  );
};

export default NoticeBadge;
