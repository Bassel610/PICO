import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  IconButton,
  Stack,
  Breadcrumbs,
  Link,
  Chip,
} from '@mui/material';
import {
  ArrowBack,
  FavoriteOutlined,
  ShoppingCart,
  Delete,
  NavigateNext,
  Star,
} from '@mui/icons-material';
import { useMainContext } from '@/store/MainContext';

const Wishlist = ({ onBack }) => {
  const { wishlist, addToCart, removeFromWishlist, clearWishlist } = useMainContext();

  const handleClearWishlist = () => {
    if (window.confirm('Are you sure you want to clear your wishlist?')) {
      clearWishlist();
    }
  };

  const handleContinueShopping = () => {
    onBack?.();
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    // Optionally remove from wishlist after adding to cart
    // removeFromWishlist(product.id);
  };

  const handleRemoveFromWishlist = (productId) => {
    removeFromWishlist(productId);
  };

  return (
    <Box sx={{ py: { xs: 2, md: 4 }, minHeight: '100vh', backgroundColor: 'var(--color-background-light)' }}>
      <Container maxWidth="lg">
        {/* Breadcrumbs */}
        <Breadcrumbs
          separator={<NavigateNext fontSize="small" />}
          sx={{ mb: 3 }}
        >
          <Link
            component="button"
            variant="body2"
            onClick={handleContinueShopping}
            sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
          >
            <ArrowBack fontSize="small" />
            Continue Shopping
          </Link>
          <Typography variant="body2" color="text.primary">
            Shopping Wish list
          </Typography>
        </Breadcrumbs>

        {/* Page Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: "1.75rem", sm: "2.25rem", md: "3rem" } }}>
            My Wishlist
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {wishlist.length > 0
              ? `${wishlist.length} item${wishlist.length > 1 ? 's' : ''} in your wishlist`
              : 'Your wishlist is empty'
            }
          </Typography>
        </Box>

        {wishlist.length === 0 ? (
          /* Empty Wishlist State */
          <Paper sx={{ p: 6, textAlign: 'center', borderRadius: 3 }}>
            <FavoriteOutlined sx={{ fontSize: 80, color: 'var(--color-neutral-400)', mb: 2 }} />
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Your wishlist is empty
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              Looks like you have not  added any items to your wishlist yet.
              Start shopping and save your favorite products for later!
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={handleContinueShopping}
              sx={{
                backgroundColor: 'var(--color-primary)',
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                textTransform: 'none',
              }}
            >
              Start Shopping
            </Button>
          </Paper>
        ) : (
          /* Wishlist with Items */
          <Grid container spacing={4}>
            {/* Wishlist Items */}
            <Grid item xs={12}>
              <Paper sx={{ p: { xs: 2, md: 3 }, borderRadius: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Saved Items ({wishlist.length})
                </Typography>

                <Grid container spacing={3}>
                  {wishlist.map((item) => (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
                      <Card sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        borderRadius: 2,
                        '&:hover': {
                          boxShadow: 3,
                          transform: 'translateY(-2px)',
                          transition: 'all 0.2s ease-in-out',
                        },
                      }}>
                        <CardMedia
                          component="img"
                          height="200"
                          image={item.image}
                          alt={item.name}
                          sx={{ objectFit: 'cover' }}
                        />
                        <CardContent sx={{ flexGrow: 1, p: 2 }}>
                          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, fontSize: '1rem' }}>
                            {item.name}
                          </Typography>

                          {item.rating && (
                            <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mb: 1 }}>
                              <Star sx={{ fontSize: 16, color: '#ffc107' }} />
                              <Typography variant="body2" color="text.secondary">
                                {item.rating}
                              </Typography>
                            </Stack>
                          )}

                          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                            <Typography variant="h6" sx={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                              ${item.price}
                            </Typography>
                            {item.originalPrice && item.originalPrice > item.price && (
                              <Typography
                                variant="body2"
                                sx={{
                                  textDecoration: 'line-through',
                                  color: 'text.secondary'
                                }}
                              >
                                ${item.originalPrice}
                              </Typography>
                            )}
                          </Stack>

                          {item.category && (
                            <Chip
                              label={item.category}
                              size="small"
                              sx={{ mb: 2 }}
                              color="primary"
                              variant="outlined"
                            />
                          )}
                        </CardContent>

                        <CardActions sx={{ p: 2, pt: 0 }}>
                          <Button
                            variant="contained"
                            fullWidth
                            startIcon={<ShoppingCart />}
                            onClick={() => handleAddToCart(item)}
                            sx={{
                              backgroundColor: 'var(--color-primary)',
                              textTransform: 'none',
                              mb: 1,
                            }}
                          >
                            Add to Cart
                          </Button>

                          <IconButton
                            onClick={() => handleRemoveFromWishlist(item.id)}
                            sx={{
                              color: 'error.main',
                              '&:hover': { backgroundColor: 'error.light', color: 'white' }
                            }}
                          >
                            <Delete />
                          </IconButton>
                        </CardActions>
                      </Card>
                    </Grid>
                  ))}
                </Grid>

                {/* Wishlist Actions */}
                <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid var(--color-border-light)' }}>
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <Button
                      variant="outlined"
                      size="large"
                      onClick={handleContinueShopping}
                      sx={{
                        borderColor: 'var(--color-neutral-400)',
                        color: 'var(--color-text-secondary)',
                        textTransform: 'none',
                        flex: 1,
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
                      onClick={handleClearWishlist}
                      sx={{
                        textTransform: 'none',
                        flex: 1,
                        '&:hover': {
                          backgroundColor: 'var(--color-error-light)',
                        },
                      }}
                    >
                      Clear Wishlist
                    </Button>
                  </Stack>
                </Box>
              </Paper>
            </Grid>


          </Grid>
        )}

        {/* Wishlist Benefits */}
        {wishlist.length > 0 && (
          <Box sx={{ mt: 6 }}>
            <Grid container spacing={3} justifyContent="center">
              <Grid item xs={12} sm={4} sx={{ textAlign: 'center' }}>
                <FavoriteOutlined sx={{ fontSize: 40, color: 'var(--color-primary)', mb: 1 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                  Save Favorites
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Keep track of products you love
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4} sx={{ textAlign: 'center' }}>
                <ShoppingCart sx={{ fontSize: 40, color: 'var(--color-success)', mb: 1 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                  Quick Add to Cart
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Easily move items to your cart
                </Typography>
              </Grid>
              <Grid item xs={12} sm={4} sx={{ textAlign: 'center' }}>
                <Star sx={{ fontSize: 40, color: 'var(--color-secondary)', mb: 1 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                  Never Miss Out
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Get notified about price drops
                </Typography>
              </Grid>
            </Grid>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default Wishlist;
