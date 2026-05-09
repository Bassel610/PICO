import { Dialog, DialogContent, DialogActions, Box, Typography, Button } from '@mui/material';
import { NOTICE_TONES } from '@/constants/notice.text';
import NoticeBadge from './NoticeBadge';

const PAPER_PROPS = (tone) => ({
  sx: {
    borderRadius: '14px 18px 18px 14px',
    overflow: 'hidden',
    position: 'relative',
    boxShadow: '0 30px 60px -20px rgba(15, 23, 42, 0.35), 0 12px 24px -10px rgba(15, 23, 42, 0.18)',
    '&::before': {
      content: '""',
      position: 'absolute',
      left: 0, top: 0, bottom: 0,
      width: 5,
      background: tone.stripe,
    },
    '&::after': {
      content: '""',
      position: 'absolute',
      right: 18, bottom: 18,
      width: 110, height: 110,
      pointerEvents: 'none',
      opacity: 0.1,
      backgroundImage: `radial-gradient(circle, ${tone.stripe} 1px, transparent 1.2px)`,
      backgroundSize: '10px 10px',
      maskImage: 'radial-gradient(circle at center, black 30%, transparent 75%)',
      WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 75%)',
    },
  },
});

const BACKDROP_SX = {
  sx: { backgroundColor: 'rgba(15, 23, 42, 0.55)', backdropFilter: 'blur(6px)' },
};

const TAG_SX = (tone) => ({
  fontSize: '0.66rem',
  fontWeight: 800,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: tone.tag,
  display: 'block',
  mb: 0.5,
});

const TITLE_SX = (tone) => ({
  fontFamily: 'serif',
  fontWeight: 700,
  fontSize: '1.55rem',
  lineHeight: 1.15,
  color: tone.body,
  letterSpacing: '-0.01em',
  mb: 1,
});

const MESSAGE_SX = (tone) => ({
  fontSize: '0.95rem',
  lineHeight: 1.55,
  color: tone.body,
  opacity: 0.85,
});

const CONTENT_SX = { pt: 4, pb: 1, pl: 4.5, pr: 4, display: 'flex', gap: 2.5, alignItems: 'flex-start' };

const ACTIONS_SX = (tone) => ({
  px: 4, pb: 3, pt: 2,
  background: `linear-gradient(180deg, transparent 0%, ${tone.bg} 100%)`,
  position: 'relative',
  zIndex: 1,
  '& > :not(:first-of-type)': { ml: 1.25 },
});

const CANCEL_SX = (tone) => ({
  textTransform: 'none',
  fontWeight: 600,
  letterSpacing: '0.02em',
  px: 2.5,
  py: 1,
  color: tone.tag,
  '&:hover': { background: `${tone.stripe}10` },
});

const CONFIRM_SX = (tone) => ({
  textTransform: 'none',
  fontWeight: 700,
  letterSpacing: '0.02em',
  px: 3,
  py: 1,
  borderRadius: '8px 12px 12px 8px',
  background: tone.stripe,
  color: 'white',
  boxShadow: `0 6px 16px -6px ${tone.stripe}`,
  '&:hover': { background: tone.tag, boxShadow: `0 10px 22px -8px ${tone.stripe}` },
  '&:disabled': { background: tone.stripe, opacity: 0.6, color: 'white' },
});

const ConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  severity = 'warning',
  tag = 'Confirm',
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  busy = false,
}) => {
  const tone = NOTICE_TONES[severity] || NOTICE_TONES.warning;
  return (
    <Dialog
      open={open}
      onClose={busy ? undefined : onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={PAPER_PROPS(tone)}
      slotProps={{ backdrop: BACKDROP_SX }}
    >
      <DialogContent sx={CONTENT_SX}>
        <NoticeBadge severity={severity} color={tone.stripe} />
        <Box sx={{ flex: 1, minWidth: 0, position: 'relative', zIndex: 1 }}>
          <Typography component="span" sx={TAG_SX(tone)}>{tag}</Typography>
          {title && <Typography component="h2" sx={TITLE_SX(tone)}>{title}</Typography>}
          {message && <Typography sx={MESSAGE_SX(tone)}>{message}</Typography>}
        </Box>
      </DialogContent>
      <DialogActions sx={ACTIONS_SX(tone)}>
        <Button onClick={onClose} disabled={busy} sx={CANCEL_SX(tone)}>{cancelLabel}</Button>
        <Button onClick={onConfirm} disabled={busy} sx={CONFIRM_SX(tone)}>{confirmLabel}</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDialog;
