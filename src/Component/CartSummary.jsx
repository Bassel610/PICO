import {
  Box,
  Typography,
  Card,
  CardContent,
  IconButton,
  Button,
  Stack,
  Divider,
  Avatar,
  Chip,
  Alert,
} from '@mui/material';
import {
  Add,
  Remove,
  Delete,
  ShoppingCartOutlined,
} from '@mui/icons-material';
import { useMainContext } from '../Context/context';

const CartSummary = ({ cart, editable = true }) => {
  const { updateCartQuantity, removeFromCart } = useMainContext();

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

  if (!cart || cart.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 6 }}>
        <ShoppingCartOutlined sx={{ fontSize: 64, color: 'var(--color-neutral-400)', mb: 2 }} />
        <Typography variant="h6" color="text.secondary" gutterBottom>
          Your cart is empty
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Add some products to get started
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Review Your Order
      </Typography>

      {/* Free shipping notice */}
      <Alert 
        severity="info" 
        sx={{ mb: 3, borderRadius: 2 }}
        icon={<ShoppingCartOutlined />}
      >
        <Typography variant="body2">
          {cart.reduce((total, item) => total + (item.price * item.quantity), 0) >= 50 
            ? '🎉 You qualify for FREE shipping!' 
            : `Add $${(50 - cart.reduce((total, item) => total + (item.price * item.quantity), 0)).toFixed(2)} more for FREE shipping`
          }
        </Typography>
      </Alert>

      <Stack spacing={2}>
        {cart.map((item) => (
          <Card key={item.id} sx={{ borderRadius: 2, border: '1px solid var(--color-border-light)' }}>
            <CardContent sx={{ p: 2 }}>
              <Stack direction="row" spacing={2} alignItems="center">
                {/* Product Image */}
                <Avatar
                  src={item.image}
                  alt={item.name}
                  variant="rounded"
                  sx={{
                    width: { xs: 60, sm: 80 },
                    height: { xs: 60, sm: 80 },
                    border: '1px solid var(--color-border-light)',
                  }}
                />

                {/* Product Info */}
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    variant="subtitle1"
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
                  
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <Chip
                      label={item.category}
                      size="small"
                      sx={{
                        backgroundColor: 'var(--color-secondary)',
                        color: 'var(--color-primary)',
                        fontSize: '0.7rem',
                      }}
                    />
                    {item.weight && (
                      <Typography variant="caption" color="text.secondary">
                        {item.weight}
                      </Typography>
                    )}
                  </Stack>

                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    {/* Price */}
                    <Box>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 600,
                          color: 'var(--color-primary)',
                          fontSize: '1.1rem',
                        }}
                      >
                        ${item.price}
                      </Typography>
                      {item.originalPrice > item.price && (
                        <Typography
                          variant="caption"
                          sx={{
                            textDecoration: 'line-through',
                            color: 'var(--color-text-secondary)',
                            ml: 1,
                          }}
                        >
                          ${item.originalPrice}
                        </Typography>
                      )}
                    </Box>

                    {/* Quantity Controls */}
                    {editable ? (
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <IconButton
                          size="small"
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          sx={{
                            border: '1px solid var(--color-border-light)',
                            width: 32,
                            height: 32,
                          }}
                        >
                          <Remove fontSize="small" />
                        </IconButton>
                        
                        <Typography
                          sx={{
                            minWidth: 40,
                            textAlign: 'center',
                            fontWeight: 600,
                            fontSize: '1rem',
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
                            width: 32,
                            height: 32,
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
                    ) : (
                      <Typography variant="body2" color="text.secondary">
                        Qty: {item.quantity}
                      </Typography>
                    )}
                  </Stack>

                  {/* Item Total */}
                  <Box sx={{ mt: 1, pt: 1, borderTop: '1px solid var(--color-border-light)' }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2" color="text.secondary">
                        Item Total:
                      </Typography>
                      <Typography
                        variant="subtitle1"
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
            </CardContent>
          </Card>
        ))}
      </Stack>

      {/* Cart Actions */}
      {editable && (
        <Box sx={{ mt: 3, pt: 3, borderTop: '1px solid var(--color-border-light)' }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              variant="outlined"
              size="large"
              sx={{
                borderColor: 'var(--color-neutral-400)',
                color: 'var(--color-text-secondary)',
                textTransform: 'none',
                '&:hover': {
                  borderColor: 'var(--color-primary)',
                  color: 'var(--color-primary)',
                },
              }}
            >
              Continue Shopping
            </Button>
            
            <Button
              variant="outlined"
              size="large"
              color="error"
              sx={{
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: 'var(--color-error-light)',
                },
              }}
            >
              Clear Cart
            </Button>
          </Stack>
        </Box>
      )}

      {/* Savings Summary */}
      {cart.some(item => item.originalPrice > item.price) && (
        <Alert severity="success" sx={{ mt: 3, borderRadius: 2 }}>
          <Typography variant="body2">
            💰 You're saving ${cart.reduce((total, item) => 
              total + ((item.originalPrice - item.price) * item.quantity), 0
            ).toFixed(2)} on this order!
          </Typography>
        </Alert>
      )}
    </Box>
  );
};

export default CartSummary;
