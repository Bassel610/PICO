import { Box, Container, Grid, Card, CardContent, Typography, Avatar, Rating, Stack } from '@mui/material';
import { FormatQuote } from '@mui/icons-material';
import SectionHeader from '@/components/SectionHeader';

const Testimonials = () => {
  // Avatars use the customer's initial on a brand background — no stock
  // photography, so we don't risk biased imagery or third-party CDNs going dark.
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Home Chef',
      rating: 5,
      comment: 'The quality of produce from Pico is absolutely outstanding! Everything arrives fresh and the organic fruits taste so much better than what I used to buy at regular stores.',
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Restaurant Owner',
      rating: 5,
      comment: 'As a restaurant owner, I need the best ingredients. Pico consistently delivers premium quality organic produce that my customers love. Their service is reliable and professional.',
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Nutritionist',
      rating: 5,
      comment: 'I recommend Pico to all my clients who want to eat healthier. Their organic selection is extensive and the nutritional value is exceptional. Plus, the convenience is unmatched!',
    },
    {
      id: 4,
      name: 'David Thompson',
      role: 'Fitness Enthusiast',
      rating: 4,
      comment: 'Great variety of fresh produce perfect for my meal prep. The delivery is always on time and the packaging keeps everything fresh. Highly recommend for anyone serious about nutrition.',
    },
    {
      id: 5,
      name: 'Lisa Park',
      role: 'Busy Parent',
      rating: 5,
      comment: 'Pico has been a lifesaver for our family! With three kids, finding time to shop for quality produce was challenging. Now we get the freshest organic food delivered right to our door.',
    },
    {
      id: 6,
      name: 'James Wilson',
      role: 'Health Coach',
      rating: 5,
      comment: 'The honey selection is incredible! As someone who values natural products, I appreciate the quality and purity of everything Pico offers. Their commitment to organic farming shows.',
    },
  ];

  const initialsOf = (name) =>
    name
      .split(' ')
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

  return (
    <Box sx={{ py: { xs: 6, md: 8 }, backgroundColor: 'var(--color-background-default)' }}>
      <Container maxWidth="lg">
        <SectionHeader
          subtitle="Customer Reviews"
          title="What Our Customers Say"
          description="Don't just take our word for it. Here's what our satisfied customers have to say about their Pico experience."
          centered
        />

        <Grid container spacing={3}>
          {testimonials.map((testimonial) => (
            <Grid item xs={12} md={6} lg={4} key={testimonial.id}>
              <Card
                sx={{
                  height: '100%',
                  borderRadius: 3,
                  border: '1px solid var(--color-border-light)',
                  transition: 'all 0.3s ease-in-out',
                  position: 'relative',
                  overflow: 'visible',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 12px 30px rgba(0,0,0,0.1)',
                    borderColor: 'var(--color-primary)',
                  },
                }}
              >
                {/* Quote Icon */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: -15,
                    left: 20,
                    backgroundColor: 'var(--color-primary)',
                    borderRadius: '50%',
                    width: 40,
                    height: 40,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px var(--shadow-brand)',
                  }}
                >
                  <FormatQuote sx={{ color: 'white', fontSize: 20 }} />
                </Box>

                <CardContent sx={{ p: 3, pt: 4 }}>
                  {/* Rating */}
                  <Rating
                    value={testimonial.rating}
                    readOnly
                    size="small"
                    sx={{
                      mb: 2,
                      '& .MuiRating-iconFilled': {
                        color: '#FFD700',
                      },
                    }}
                  />

                  {/* Comment */}
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'var(--color-text-primary)',
                      lineHeight: 1.6,
                      mb: 3,
                      fontSize: '0.95rem',
                      fontStyle: 'italic',
                    }}
                  >
                    "{testimonial.comment}"
                  </Typography>

                  {/* Customer Info */}
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Avatar
                      alt={testimonial.name}
                      sx={{
                        width: 50,
                        height: 50,
                        border: '2px solid var(--color-secondary)',
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        fontWeight: 600,
                      }}
                    >
                      {initialsOf(testimonial.name)}
                    </Avatar>
                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 600,
                          color: 'var(--color-text-primary)',
                          fontSize: '0.95rem',
                        }}
                      >
                        {testimonial.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'var(--color-text-secondary)',
                          fontSize: '0.85rem',
                        }}
                      >
                        {testimonial.role}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Trust Indicators */}
        <Box
          sx={{
            mt: 6,
            p: 4,
            backgroundColor: 'var(--color-secondary-light)',
            borderRadius: 3,
            textAlign: 'center',
          }}
        >
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} sm={3}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'var(--color-primary)' }}>
                10,000+
              </Typography>
              <Typography variant="body2" sx={{ color: 'var(--color-text-secondary)' }}>
                Happy Customers
              </Typography>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'var(--color-primary)' }}>
                4.9/5
              </Typography>
              <Typography variant="body2" sx={{ color: 'var(--color-text-secondary)' }}>
                Average Rating
              </Typography>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'var(--color-primary)' }}>
                50+
              </Typography>
              <Typography variant="body2" sx={{ color: 'var(--color-text-secondary)' }}>
                Organic Farms
              </Typography>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'var(--color-primary)' }}>
                24/7
              </Typography>
              <Typography variant="body2" sx={{ color: 'var(--color-text-secondary)' }}>
                Customer Support
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Testimonials;
