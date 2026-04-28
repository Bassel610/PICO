import {
  Box,
  Typography,
  Button,
  Stack,
  Divider,
  Avatar,
  Popover,
  IconButton,
  Chip,
  Alert,
} from '@mui/material';
import {
  ShoppingCart,
  Add,
  Remove,
  Delete,
  ArrowForward,
  Close,
} from '@mui/icons-material';
import { useMainContext } from '@/store/MainContext';

const MiniCart = ({ anchorEl, open, onClose, onViewCart, onCheckout }) => {
  const { cart, cartTotal, cartCount, updateCartQuantity, removeFromCart } = useMainContext();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartQuantity(productId, newQuantity);
    }
  };

  const handleRemoveItem = (productId) => {
    removeFromCart(productId);
  };

  const shippingCost = cartTotal >= 50 ? 0 : 5.99;
  const tax = cartTotal * 0.08;
  const finalTotal = cartTotal + shippingCost + tax;

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      sx={{
        '& .MuiPopover-paper': {
          width: 380,
          maxWidth: '90vw',
          maxHeight: '80vh',
          borderRadius: 2,
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          border: '1px solid var(--color-border-light)',
        },
      }}
    >
      <Box sx={{ maxHeight: '80vh', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Box
          sx={{
            p: 2,
            borderBottom: '1px solid var(--color-border-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <ShoppingCart color="primary" />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Cart ({cartCount})
            </Typography>
          </Stack>
          <IconButton onClick={onClose} size="small">
            <Close />
          </IconButton>
        </Box>

        {cartCount === 0 ? (
          /* Empty Cart */
          <Box sx={{ p: 3, textAlign: 'center' }}>
            <ShoppingCart sx={{ fontSize: 48, color: 'var(--color-neutral-400)', mb: 2 }} />
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
              Your cart is empty
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Add some products to get started
            </Typography>
            <Button
              variant="contained"
              onClick={onClose}
              sx={{
                backgroundColor: 'var(--color-primary)',
                textTransform: 'none',
              }}
            >
              Continue Shopping
            </Button>
          </Box>
        ) : (
          <>
            {/* Free Shipping Notice */}
            {cartTotal < 50 && (
              <Alert severity="info" sx={{ m: 2, borderRadius: 2 }}>
                <Typography variant="body2">
                  Add <strong>${(50 - cartTotal).toFixed(2)}</strong> more for FREE shipping!
                </Typography>
              </Alert>
            )}

            {/* Cart Items */}
            <Box sx={{ flex: 1, overflow: 'auto', maxHeight: 300 }}>
              <Stack spacing={1} sx={{ p: 2 }}>
                {cart.slice(0, 3).map((item) => (
                  <Box
                    key={item.id}
                    sx={{
                      p: 1.5,
                      border: '1px solid var(--color-border-light)',
                      borderRadius: 2,
                      backgroundColor: 'var(--color-background-default)',
                    }}
                  >
                    <Stack direction="row" spacing={2} alignItems="center">
                      {/* Product Image */}
                      <Avatar
                        src={item.image}
                        alt={item.name}
                        variant="rounded"
                        sx={{ width: 40, height: 40 }}
                      />

                      {/* Product Info */}
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 600,
                            mb: 0.5,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {item.name}
                        </Typography>
                        
                        <Stack direction="row" alignItems="center" justifyContent="space-between">
                          <Typography variant="body2" sx={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                            ${item.price}
                          </Typography>

                          {/* Quantity Controls */}
                          <Stack direction="row" alignItems="center" spacing={0.5}>
                            <IconButton
                              size="small"
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              sx={{ width: 24, height: 24 }}
                            >
                              <Remove fontSize="small" />
                            </IconButton>
                            
                            <Typography sx={{ minWidth: 20, textAlign: 'center', fontSize: '0.8rem' }}>
                              {item.quantity}
                            </Typography>
                            
                            <IconButton
                              size="small"
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              sx={{ width: 24, height: 24 }}
                            >
                              <Add fontSize="small" />
                            </IconButton>

                            <IconButton
                              size="small"
                              onClick={() => handleRemoveItem(item.id)}
                              sx={{
                                color: 'var(--color-error)',
                                width: 24,
                                height: 24,
                                ml: 0.5,
                              }}
                            >
                              <Delete fontSize="small" />
                            </IconButton>
                          </Stack>
                        </Stack>
                      </Box>
                    </Stack>
                  </Box>
                ))}

                {/* Show more items indicator */}
                {cart.length > 3 && (
                  <Box sx={{ textAlign: 'center', py: 1 }}>
                    <Chip
                      label={`+${cart.length - 3} more items`}
                      size="small"
                      variant="outlined"
                      onClick={onViewCart}
                      sx={{ cursor: 'pointer' }}
                    />
                  </Box>
                )}
              </Stack>
            </Box>

            {/* Cart Summary */}
            <Box
              sx={{
                p: 2,
                borderTop: '1px solid var(--color-border-light)',
                backgroundColor: 'var(--color-background-light)',
              }}
            >
              <Stack spacing={1} sx={{ mb: 2 }}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2">Subtotal</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    ${cartTotal.toFixed(2)}
                  </Typography>
                </Stack>
                
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2">Shipping</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {shippingCost === 0 ? (
                      <span style={{ color: 'var(--color-success)' }}>FREE</span>
                    ) : (
                      `$${shippingCost.toFixed(2)}`
                    )}
                  </Typography>
                </Stack>
                
                <Divider />
                
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    Total
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                    ${finalTotal.toFixed(2)}
                  </Typography>
                </Stack>
              </Stack>

              {/* Action Buttons */}
              <Stack spacing={1}>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={onCheckout}
                  endIcon={<ArrowForward />}
                  sx={{
                    backgroundColor: 'var(--color-primary)',
                    color: 'white',
                    py: 1,
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    '&:hover': {
                      backgroundColor: 'var(--color-primary-dark)',
                    },
                  }}
                >
                  Checkout
                </Button>
                
                <Button
                  variant="outlined"
                  fullWidth
                  onClick={onViewCart}
                  sx={{
                    borderColor: 'var(--color-primary)',
                    color: 'var(--color-primary)',
                    py: 1,
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    '&:hover': {
                      backgroundColor: 'var(--color-secondary-light)',
                    },
                  }}
                >
                  View Cart
                </Button>
              </Stack>
            </Box>
          </>
        )}
      </Box>
    </Popover>
  );
};

export default MiniCart;
