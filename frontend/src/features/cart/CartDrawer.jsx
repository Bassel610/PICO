import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Button,
  Stack,
  Divider,
  Avatar,
  Badge,
  Alert,
  Chip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Close,
  Add,
  Remove,
  Delete,
  ShoppingCart,
  ArrowForward,
  LocalShipping,
} from '@mui/icons-material';
import { useMainContext } from '@/store/MainContext';

const CartDrawer = ({ open, onClose, onViewCart, onCheckout }) => {
  const { cart, cartTotal, cartCount, updateCartQuantity, removeFromCart } = useMainContext();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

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
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: { xs: '100vw', sm: 400 },
          maxWidth: '100vw',
        },
      }}
    >
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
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
              Shopping Cart
            </Typography>
            <Badge
              badgeContent={cartCount}
              color="primary"
              sx={{
                '& .MuiBadge-badge': {
                  backgroundColor: 'var(--color-primary)',
                  color: 'white',
                },
              }}
            />
          </Stack>
          <IconButton onClick={onClose} size="small">
            <Close />
          </IconButton>
        </Box>

        {/* Cart Content */}
        <Box sx={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {cartCount === 0 ? (
            /* Empty Cart */
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                p: 3,
                textAlign: 'center',
              }}
            >
              <ShoppingCart sx={{ fontSize: 64, color: 'var(--color-neutral-400)', mb: 2 }} />
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Your cart is empty
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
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
                    Add <strong>${(50 - cartTotal).toFixed(2)}</strong> more for FREE shipping! 🚚
                  </Typography>
                </Alert>
              )}

              {/* Cart Items */}
              <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
                <Stack spacing={2}>
                  {cart.map((item) => (
                    <Box
                      key={item.id}
                      sx={{
                        p: 2,
                        border: '1px solid var(--color-border-light)',
                        borderRadius: 2,
                        backgroundColor: 'var(--color-background-default)',
                      }}
                    >
                      <Stack direction="row" spacing={2} alignItems="flex-start">
                        {/* Product Image */}
                        <Avatar
                          src={item.image}
                          alt={item.name}
                          variant="rounded"
                          sx={{
                            width: 60,
                            height: 60,
                            border: '1px solid var(--color-border-light)',
                          }}
                        />

                        {/* Product Info */}
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography
                            variant="subtitle2"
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
                          
                          <Chip
                            label={item.category}
                            size="small"
                            sx={{
                              backgroundColor: 'var(--color-secondary)',
                              color: 'var(--color-primary)',
                              fontSize: '0.7rem',
                              mb: 1,
                            }}
                          />

                          <Stack direction="row" alignItems="center" justifyContent="space-between">
                            <Typography
                              variant="subtitle2"
                              sx={{
                                fontWeight: 600,
                                color: 'var(--color-primary)',
                              }}
                            >
                              ${item.price}
                            </Typography>

                            {/* Quantity Controls */}
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <IconButton
                                size="small"
                                onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                                sx={{
                                  border: '1px solid var(--color-border-light)',
                                  width: 28,
                                  height: 28,
                                }}
                              >
                                <Remove fontSize="small" />
                              </IconButton>
                              
                              <Typography
                                sx={{
                                  minWidth: 30,
                                  textAlign: 'center',
                                  fontWeight: 600,
                                  fontSize: '0.9rem',
                                }}
                              >
                                {item.quantity}
                              </Typography>
                              
                              <IconButton
                                size="small"
                                onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                disabled={item.quantity >= (item.stockQuantity || 99)}
                                sx={{
                                  border: '1px solid var(--color-border-light)',
                                  width: 28,
                                  height: 28,
                                }}
                              >
                                <Add fontSize="small" />
                              </IconButton>

                              <IconButton
                                size="small"
                                onClick={() => handleRemoveItem(item.id)}
                                sx={{
                                  color: 'var(--color-error)',
                                  ml: 1,
                                  '&:hover': {
                                    backgroundColor: 'var(--color-error-light)',
                                  },
                                }}
                              >
                                <Delete fontSize="small" />
                              </IconButton>
                            </Stack>
                          </Stack>

                          {/* Item Total */}
                          <Box sx={{ mt: 1, pt: 1, borderTop: '1px solid var(--color-border-light)' }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography variant="caption" color="text.secondary">
                                Item Total:
                              </Typography>
                              <Typography
                                variant="subtitle2"
                                sx={{
                                  fontWeight: 600,
                                  color: 'var(--color-primary)',
                                }}
                              >
                                ${(item.price * item.quantity).toFixed(2)}
                              </Typography>
                            </Stack>
                          </Box>
                        </Box>
                      </Stack>
                    </Box>
                  ))}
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
                    <Typography variant="body2">
                      Subtotal ({cartCount} items)
                    </Typography>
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
                  
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2">Tax</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      ${tax.toFixed(2)}
                    </Typography>
                  </Stack>
                  
                  <Divider />
                  
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Total
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                      ${finalTotal.toFixed(2)}
                    </Typography>
                  </Stack>
                </Stack>

                {/* Action Buttons */}
                <Stack spacing={2}>
                  <Button
                    variant="contained"
                    fullWidth
                    onClick={onCheckout}
                    endIcon={<ArrowForward />}
                    sx={{
                      backgroundColor: 'var(--color-primary)',
                      color: 'white',
                      py: 1.5,
                      fontSize: '1rem',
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
                      py: 1.5,
                      fontSize: '1rem',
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

                {/* Trust Indicators */}
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 2, justifyContent: 'center' }}>
                  <LocalShipping sx={{ fontSize: 16, color: 'var(--color-success)' }} />
                  <Typography variant="caption" color="text.secondary">
                    Secure checkout • Free returns
                  </Typography>
                </Stack>
              </Box>
            </>
          )}
        </Box>
      </Box>
    </Drawer>
  );
};

export default CartDrawer;
