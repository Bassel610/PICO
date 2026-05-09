import { Box, Stack, Avatar, Typography, IconButton } from '@mui/material';
import { Delete } from '@mui/icons-material';
import QuantityStepper from '@/atoms/QuantityStepper';
import PriceTag from '@/atoms/PriceTag';
import CategoryChip from '@/atoms/CategoryChip';
import { CART_TEXT } from '@/constants/cart.text';

const ROW_SX = (compact) => ({
  p: compact ? 1.5 : 2,
  border: '1px solid var(--color-border-light)',
  borderRadius: 2,
  backgroundColor: 'var(--color-background-default)',
});
const NAME_SX = {
  fontWeight: 600, mb: 0.5,
  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
};
const DEL_SX = {
  color: 'var(--color-error)', ml: 1,
  '&:hover': { backgroundColor: 'var(--color-error-light)' },
};

const CartItemRow = ({ item, onChangeQty, onRemove, compact = false, showTotal = true, editable = true }) => {
  const avatarSize = compact ? 40 : 60;
  return (
    <Box sx={ROW_SX(compact)}>
      <Stack direction="row" spacing={2} alignItems="flex-start">
        <Avatar src={item.image} alt={item.name} variant="rounded" sx={{ width: avatarSize, height: avatarSize }} />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="subtitle2" sx={NAME_SX}>{item.name}</Typography>
          {!compact && <CategoryChip label={item.category} sx={{ mb: 1 }} />}
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <PriceTag price={item.price} originalPrice={item.originalPrice} size="0.95rem" />
            {editable ? (
              <Stack direction="row" alignItems="center">
                <QuantityStepper
                  value={item.quantity}
                  onChange={(q) => onChangeQty(item.id, q)}
                  max={item.stockQuantity || 99}
                  size={compact ? 24 : 28}
                />
                <IconButton size="small" onClick={() => onRemove(item.id)} sx={DEL_SX}>
                  <Delete fontSize="small" />
                </IconButton>
              </Stack>
            ) : (
              <Typography variant="body2" color="text.secondary">{CART_TEXT.qtyLabel(item.quantity)}</Typography>
            )}
          </Stack>
          {showTotal && !compact && (
            <Box sx={{ mt: 1, pt: 1, borderTop: '1px solid var(--color-border-light)' }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="caption" color="text.secondary">{CART_TEXT.itemTotal}</Typography>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </Typography>
              </Stack>
            </Box>
          )}
        </Box>
      </Stack>
    </Box>
  );
};

export default CartItemRow;
