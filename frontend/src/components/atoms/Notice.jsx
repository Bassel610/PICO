import { Box, Typography, IconButton } from '@mui/material';
import { Close } from '@mui/icons-material';
import { NOTICE_LABELS, NOTICE_TONES } from '@/constants/notice.text';
import NoticeBadge from './NoticeBadge';

const SHELL_SX = (tone) => ({
  position: 'relative',
  display: 'flex',
  alignItems: 'flex-start',
  gap: 1.5,
  pl: 2.25,
  pr: 2,
  py: 1.5,
  mb: 2.5,
  borderRadius: '12px 14px 14px 12px',
  background: tone.bg,
  overflow: 'hidden',
  boxShadow: '0 1px 0 rgba(15, 23, 42, 0.04), 0 10px 28px -16px rgba(15, 23, 42, 0.18)',
  '&::before': {
    content: '""',
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    background: tone.stripe,
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    right: 12,
    bottom: 8,
    width: 70,
    height: 70,
    pointerEvents: 'none',
    opacity: 0.18,
    backgroundImage: `radial-gradient(circle, ${tone.stripe} 1px, transparent 1.2px)`,
    backgroundSize: '8px 8px',
    maskImage: 'radial-gradient(circle at center, black 35%, transparent 75%)',
    WebkitMaskImage: 'radial-gradient(circle at center, black 35%, transparent 75%)',
    display: { xs: 'none', sm: 'block' },
  },
  animation: 'noticeIn 360ms cubic-bezier(0.22, 1, 0.36, 1)',
  '@keyframes noticeIn': {
    from: { opacity: 0, transform: 'translateY(-4px) translateX(-6px)' },
    to: { opacity: 1, transform: 'translateY(0) translateX(0)' },
  },
});

const TAG_SX = (color) => ({
  fontSize: '0.66rem',
  fontWeight: 800,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color,
  display: 'inline-block',
  mb: 0.25,
});

const BODY_SX = (color) => ({
  fontSize: '0.92rem',
  lineHeight: 1.55,
  color,
  fontWeight: 500,
});

const CLOSE_SX = {
  alignSelf: 'flex-start',
  ml: 'auto',
  mt: -0.25,
  width: 26,
  height: 26,
  opacity: 0.45,
  transition: 'opacity 160ms ease',
  '&:hover': { opacity: 0.85, background: 'transparent' },
};

const Notice = ({ severity = 'info', title, onClose, children }) => {
  if (!children) return null;
  const tone = NOTICE_TONES[severity] || NOTICE_TONES.info;
  const label = title ?? NOTICE_LABELS[severity];
  return (
    <Box sx={SHELL_SX(tone)} role="alert" aria-live="polite">
      <NoticeBadge severity={severity} color={tone.stripe} />
      <Box sx={{ flex: 1, minWidth: 0, position: 'relative', zIndex: 1 }}>
        {label && <Typography component="span" sx={TAG_SX(tone.tag)}>{label}</Typography>}
        <Typography component="div" sx={BODY_SX(tone.body)}>{children}</Typography>
      </Box>
      {onClose && (
        <IconButton onClick={onClose} sx={CLOSE_SX} aria-label="Dismiss">
          <Close sx={{ fontSize: 16, color: tone.tag }} />
        </IconButton>
      )}
    </Box>
  );
};

export default Notice;
