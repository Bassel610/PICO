import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '@/api/products.api';
import { useGoBack } from '@/hooks/useGoBack';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  IconButton,
  Rating,
  Chip,
  Stack,
  Card,
  Avatar,
  TextField,
  Alert,
  Breadcrumbs,
  Link,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
} from '@mui/material';
import {
  Add,
  Remove,
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  Share,
  LocalShipping,
  Security,
  Verified,
  NavigateNext,
  ArrowBack,
} from '@mui/icons-material';
import { useMainContext } from '@/store/MainContext';
import ProductCard from '@/features/products/ProductCard';

const ProductDetail = () => {
  const { id: productId } = useParams();
  const onBack = useGoBack('/products');
  const {
    products,
    addToCart,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    getCartItemQuantity,
  } = useMainContext();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState(0);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isWishlisted = product ? isInWishlist(product.id) : false;
  const cartQuantity = product ? getCartItemQuantity(product.id) : 0;

  // Load product from API
  useEffect(() => {
    const loadProduct = async () => {
      if (!productId) return;

      setLoading(true);
      setError(null);

      try {
        const productData = await getProductById(productId);
        if (productData) {
          setProduct(productData);
          setSelectedImage(0);
          setQuantity(1);
        } else {
          setError('Product not found');
        }
      } catch (err) {
        setError('Failed to load product');
        console.error('Error loading product:', err);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [productId]);

  // Related products (same category, excluding current product)
  const relatedProducts = products
    .filter(p => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
          <Typography>Loading product...</Typography>
        </Box>
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">
          {error || 'Product not found. Please check the product ID and try again.'}
        </Alert>
      </Container>
    );
  }

  const handleQuantityChange = (change) => {
    setQuantity(prev => Math.max(1, Math.min(prev + change, product.stockQuantity)));
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    // Handle review submission
    console.log('Review submitted:', newReview);
    setNewReview({ rating: 5, comment: '' });
    setShowReviewForm(false);
  };

  const discountPercentage = product.originalPrice > product.price 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  // Mock reviews data
  const reviews = [
    {
      id: 1,
      user: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face',
      rating: 5,
      date: '2024-01-15',
      comment: 'Absolutely fresh and delicious! The quality exceeded my expectations.',
      verified: true,
    },
    {
      id: 2,
      user: 'Mike Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
      rating: 4,
      date: '2024-01-10',
      comment: 'Great product, fast delivery. Will definitely order again.',
      verified: true,
    },
  ];

  return (
    <Box sx={{ py: { xs: 2, md: 4 }, minHeight: '100vh' }}>
      <Container maxWidth="lg">
        {/* Breadcrumbs */}
        <Breadcrumbs
          separator={<NavigateNext fontSize="small" />}
          sx={{ mb: 3 }}
        >
          <Link
            component="button"
            variant="body2"
            onClick={onBack}
            sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
          >
            <ArrowBack fontSize="small" />
            Back to Products
          </Link>
          <Typography variant="body2" color="text.primary">
            {product.category}
          </Typography>
          <Typography variant="body2" color="text.primary">
            {product.name}
          </Typography>
        </Breadcrumbs>

        <Grid container spacing={4}>
          {/* Product Images */}
          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'sticky', top: 100 }}>
              {/* Main Image */}
              <Box
                sx={{
                  position: 'relative',
                  mb: 2,
                  borderRadius: 3,
                  overflow: 'hidden',
                  backgroundColor: 'var(--color-neutral-100)',
                }}
              >
                <img
                  src={product.images?.[selectedImage] || product.image}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '400px',
                    objectFit: 'cover',
                  }}
                />

                {/* Discount Badge */}
                {discountPercentage > 0 && (
                  <Chip
                    label={`-${discountPercentage}%`}
                    sx={{
                      position: 'absolute',
                      top: 16,
                      left: 16,
                      backgroundColor: 'var(--color-error)',
                      color: 'white',
                      fontWeight: 600,
                    }}
                  />
                )}

                {/* Stock Status */}
                {!product.inStock && (
                  <Chip
                    label="Out of Stock"
                    sx={{
                      position: 'absolute',
                      top: 16,
                      right: 16,
                      backgroundColor: 'var(--color-neutral-600)',
                      color: 'white',
                      fontWeight: 600,
                    }}
                  />
                )}
              </Box>

              {/* Thumbnail Images */}
              {product.images && product.images.length > 1 && (
                <Stack direction="row" spacing={1} sx={{ overflowX: 'auto' }}>
                  {product.images.map((image, index) => (
                    <Box
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      sx={{
                        minWidth: 80,
                        height: 80,
                        borderRadius: 2,
                        overflow: 'hidden',
                        cursor: 'pointer',
                        border: selectedImage === index ? '2px solid var(--color-primary)' : '2px solid transparent',
                        transition: 'border-color 0.3s ease',
                      }}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    </Box>
                  ))}
                </Stack>
              )}
            </Box>
          </Grid>

          {/* Product Information */}
          <Grid item xs={12} md={6}>
            <Box>
              {/* Category */}
              <Chip
                label={product.category}
                size="small"
                sx={{
                  backgroundColor: 'var(--color-secondary)',
                  color: 'var(--color-primary)',
                  fontWeight: 500,
                  mb: 2,
                }}
              />

              {/* Product Name */}
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 700,
                  mb: 2,
                  fontSize: { xs: '1.8rem', md: '2.5rem' },
                  lineHeight: 1.2,
                }}
              >
                {product.name}
              </Typography>

              {/* Rating and Reviews */}
              <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
                <Rating value={product.rating} precision={0.1} readOnly />
                <Typography variant="body2" color="text.secondary">
                  ({product.reviews} reviews)
                </Typography>
                <Chip
                  icon={<Verified />}
                  label="Verified Quality"
                  size="small"
                  color="success"
                  variant="outlined"
                />
              </Stack>

              {/* Price */}
              <Box sx={{ mb: 3 }}>
                <Stack direction="row" alignItems="baseline" spacing={2}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      color: 'var(--color-primary)',
                      fontSize: { xs: '1.5rem', md: '2rem' },
                    }}
                  >
                    ${product.price}
                  </Typography>
                  {product.originalPrice > product.price && (
                    <Typography
                      variant="h6"
                      sx={{
                        textDecoration: 'line-through',
                        color: 'var(--color-text-secondary)',
                        fontSize: '1.2rem',
                      }}
                    >
                      ${product.originalPrice}
                    </Typography>
                  )}
                  <Typography variant="body2" color="text.secondary">
                    per {product.weight}
                  </Typography>
                </Stack>
              </Box>

              {/* Description */}
              <Typography
                variant="body1"
                sx={{
                  mb: 3,
                  lineHeight: 1.6,
                  color: 'var(--color-text-secondary)',
                }}
              >
                {product.description}
              </Typography>

              {/* Tags */}
              <Stack direction="row" spacing={1} sx={{ mb: 3, flexWrap: 'wrap', gap: 1 }}>
                {product.tags.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    size="small"
                    variant="outlined"
                    sx={{ textTransform: 'capitalize' }}
                  />
                ))}
              </Stack>

              {/* Quantity and Add to Cart */}
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                  Quantity
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Stack direction="row" alignItems="center" sx={{ border: '1px solid var(--color-border-light)', borderRadius: 2 }}>
                    <IconButton
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      sx={{ borderRadius: 0 }}
                    >
                      <Remove />
                    </IconButton>
                    <Typography
                      sx={{
                        px: 2,
                        py: 1,
                        minWidth: 60,
                        textAlign: 'center',
                        fontWeight: 600,
                      }}
                    >
                      {quantity}
                    </Typography>
                    <IconButton
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= product.stockQuantity}
                      sx={{ borderRadius: 0 }}
                    >
                      <Add />
                    </IconButton>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    {product.stockQuantity} available
                  </Typography>
                </Stack>
              </Box>

              {/* Action Buttons */}
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<ShoppingCart />}
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  sx={{
                    backgroundColor: 'var(--color-primary)',
                    color: 'white',
                    py: 1.5,
                    px: 4,
                    fontSize: '1rem',
                    fontWeight: 600,
                    borderRadius: 2,
                    textTransform: 'none',
                    flex: 1,
                    '&:hover': {
                      backgroundColor: 'var(--color-primary-dark)',
                    },
                  }}
                >
                  {cartQuantity > 0 ? `Update Cart (${cartQuantity})` : 'Add to Cart'}
                </Button>

                <IconButton
                  onClick={handleWishlistToggle}
                  sx={{
                    border: '1px solid var(--color-border-light)',
                    borderRadius: 2,
                    p: 1.5,
                    color: isWishlisted ? 'var(--color-error)' : 'var(--color-text-secondary)',
                    '&:hover': {
                      backgroundColor: 'var(--color-secondary-light)',
                    },
                  }}
                >
                  {isWishlisted ? <Favorite /> : <FavoriteBorder />}
                </IconButton>

                <IconButton
                  sx={{
                    border: '1px solid var(--color-border-light)',
                    borderRadius: 2,
                    p: 1.5,
                    color: 'var(--color-text-secondary)',
                    '&:hover': {
                      backgroundColor: 'var(--color-secondary-light)',
                    },
                  }}
                >
                  <Share />
                </IconButton>
              </Stack>

              {/* Features */}
              <Stack spacing={2}>
                <Stack direction="row" alignItems="center" spacing={2}>
                  <LocalShipping color="primary" />
                  <Box>
                    <Typography variant="subtitle2" fontWeight={600}>
                      Free Delivery
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      On orders over $50
                    </Typography>
                  </Box>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Security color="primary" />
                  <Box>
                    <Typography variant="subtitle2" fontWeight={600}>
                      Secure Payment
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      100% secure checkout
                    </Typography>
                  </Box>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Verified color="primary" />
                  <Box>
                    <Typography variant="subtitle2" fontWeight={600}>
                      Quality Guarantee
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Fresh or your money back
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
            </Box>
          </Grid>
        </Grid>

        {/* Product Details Tabs */}
        <Box sx={{ mt: 6 }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            sx={{
              borderBottom: '1px solid var(--color-border-light)',
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '1rem',
              },
            }}
          >
            <Tab label="Product Details" />
            <Tab label="Nutrition Facts" />
            <Tab label={`Reviews (${reviews.length})`} />
          </Tabs>

          {/* Tab Panels */}
          <Box sx={{ py: 4 }}>
            {/* Product Details Tab */}
            {activeTab === 0 && (
              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Product Information
                  </Typography>
                  <TableContainer component={Paper} variant="outlined">
                    <Table>
                      <TableBody>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600 }}>Origin</TableCell>
                          <TableCell>{product.origin}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600 }}>Weight</TableCell>
                          <TableCell>{product.weight}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600 }}>Category</TableCell>
                          <TableCell>{product.category}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600 }}>Stock</TableCell>
                          <TableCell>
                            <Chip
                              label={product.inStock ? 'In Stock' : 'Out of Stock'}
                              color={product.inStock ? 'success' : 'error'}
                              size="small"
                            />
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Storage & Care
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 2, lineHeight: 1.6 }}>
                    Store in a cool, dry place away from direct sunlight. For best quality,
                    consume within the recommended timeframe. Wash thoroughly before consumption.
                  </Typography>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Quality Assurance
                  </Typography>
                  <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                    All our products are carefully selected and undergo rigorous quality checks.
                    We guarantee freshness and quality or your money back.
                  </Typography>
                </Grid>
              </Grid>
            )}

            {/* Nutrition Facts Tab */}
            {activeTab === 1 && (
              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Nutrition Facts
                  </Typography>
                  <TableContainer component={Paper} variant="outlined">
                    <Table>
                      <TableBody>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600 }}>Calories</TableCell>
                          <TableCell>{product.nutritionFacts.calories}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600 }}>Carbohydrates</TableCell>
                          <TableCell>{product.nutritionFacts.carbs}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600 }}>Fiber</TableCell>
                          <TableCell>{product.nutritionFacts.fiber}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600 }}>Sugar</TableCell>
                          <TableCell>{product.nutritionFacts.sugar}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600 }}>Protein</TableCell>
                          <TableCell>{product.nutritionFacts.protein}</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Health Benefits
                  </Typography>
                  <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                    Rich in essential vitamins, minerals, and antioxidants. Supports a healthy
                    lifestyle and provides natural energy. Perfect for maintaining a balanced diet.
                  </Typography>
                </Grid>
              </Grid>
            )}

            {/* Reviews Tab */}
            {activeTab === 2 && (
              <Box>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                  <Typography variant="h6" fontWeight={600}>
                    Customer Reviews
                  </Typography>
                  <Button
                    variant="outlined"
                    onClick={() => setShowReviewForm(!showReviewForm)}
                    sx={{ textTransform: 'none' }}
                  >
                    Write a Review
                  </Button>
                </Stack>

                {/* Review Form */}
                {showReviewForm && (
                  <ProductCard sx={{ mb: 4, p: 3 }}>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                      Write Your Review
                    </Typography>
                    <Box component="form" onSubmit={handleReviewSubmit}>
                      <Stack spacing={3}>
                        <Box>
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            Rating
                          </Typography>
                          <Rating
                            value={newReview.rating}
                            onChange={(event, newValue) => {
                              setNewReview({ ...newReview, rating: newValue });
                            }}
                          />
                        </Box>
                        <TextField
                          fullWidth
                          multiline
                          rows={4}
                          label="Your Review"
                          value={newReview.comment}
                          onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                          placeholder="Share your experience with this product..."
                        />
                        <Stack direction="row" spacing={2}>
                          <Button
                            type="submit"
                            variant="contained"
                            disabled={!newReview.comment.trim()}
                          >
                            Submit Review
                          </Button>
                          <Button
                            variant="outlined"
                            onClick={() => setShowReviewForm(false)}
                          >
                            Cancel
                          </Button>
                        </Stack>
                      </Stack>
                    </Box>
                  </ProductCard>
                )}

                {/* Reviews List */}
                <Stack spacing={3}>
                  {reviews.map((review) => (
                    <ProductCard key={review.id} sx={{ p: 3 }}>
                      <Stack direction="row" spacing={2}>
                        <Avatar src={review.avatar} alt={review.user} />
                        <Box sx={{ flex: 1 }}>
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 1 }}>
                            <Box>
                              <Stack direction="row" alignItems="center" spacing={1}>
                                <Typography variant="subtitle1" fontWeight={600}>
                                  {review.user}
                                </Typography>
                                {review.verified && (
                                  <Chip
                                    icon={<Verified />}
                                    label="Verified Purchase"
                                    size="small"
                                    color="success"
                                    variant="outlined"
                                  />
                                )}
                              </Stack>
                              <Typography variant="body2" color="text.secondary">
                                {new Date(review.date).toLocaleDateString()}
                              </Typography>
                            </Box>
                            <Rating value={review.rating} readOnly size="small" />
                          </Stack>
                          <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                            {review.comment}
                          </Typography>
                        </Box>
                      </Stack>
                    </ProductCard>
                  ))}
                </Stack>
              </Box>
            )}
          </Box>
        </Box>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <Box sx={{ mt: 6 }}>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
              Related Products
            </Typography>
            <Grid container spacing={3}>
              {relatedProducts.map((relatedProduct) => (
                <Grid item xs={12} sm={6} md={3} key={relatedProduct.id}>
                  <ProductCard product={relatedProduct} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default ProductDetailPage;
