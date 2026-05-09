import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Stack,
  Breadcrumbs,
  Link,
  Alert,
  Divider,
} from '@mui/material';
import {
  ArrowBack,
  NavigateNext,
  Phone,
  Email,
  LocationOn,
  AccessTime,
  Send,
} from '@mui/icons-material';

const Contact = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleBackToHome = () => {
    onBack?.();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <Phone sx={{ fontSize: 30, color: 'var(--color-primary)' }} />,
      title: 'Phone',
      details: ['+1 (555) 123-4567', '+1 (555) 123-4568'],
      subtitle: 'Mon-Fri 8AM-6PM'
    },
    {
      icon: <Email sx={{ fontSize: 30, color: 'var(--color-secondary)' }} />,
      title: 'Email',
      details: ['hello@picofresh.com', 'support@picofresh.com'],
      subtitle: 'We reply within 24 hours'
    },
    {
      icon: <LocationOn sx={{ fontSize: 30, color: 'var(--color-success)' }} />,
      title: 'Address',
      details: ['123 Fresh Market St', 'Organic Valley, CA 90210'],
      subtitle: 'Visit our store'
    },
    {
      icon: <AccessTime sx={{ fontSize: 30, color: 'var(--color-accent)' }} />,
      title: 'Store Hours',
      details: ['Mon-Sat: 7AM-8PM', 'Sunday: 8AM-6PM'],
      subtitle: 'Always fresh'
    }
  ];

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
            onClick={handleBackToHome}
            sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
          >
            <ArrowBack fontSize="small" />
            Home
          </Link>
          <Typography variant="body2" color="text.primary">
            Contact Us
          </Typography>
        </Breadcrumbs>

        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h2" sx={{ fontWeight: 700, mb: 3, color: "var(--color-primary)", fontSize: { xs: "1.875rem", sm: "2.5rem", md: "3.75rem" } }}>
            Get in Touch
          </Typography>
          <Typography variant="h6" sx={{ color: 'text.secondary', maxWidth: '600px', mx: 'auto' }}>
            Have questions about our products or need help with your order? We're here to help!
          </Typography>
        </Box>

        <Grid container spacing={6}>
          {/* Contact Information */}
          <Grid item xs={12} md={6}>
            <Typography variant="h4" sx={{ fontWeight: 600, mb: 4 }}>
              Contact Information
            </Typography>
            
            <Grid container spacing={3}>
              {contactInfo.map((info, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Card sx={{ p: 3, height: '100%', borderRadius: 3 }}>
                    <Stack spacing={2}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        {info.icon}
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {info.title}
                        </Typography>
                      </Box>
                      <Box>
                        {info.details.map((detail, idx) => (
                          <Typography key={idx} variant="body1" sx={{ mb: 0.5 }}>
                            {detail}
                          </Typography>
                        ))}
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                          {info.subtitle}
                        </Typography>
                      </Box>
                    </Stack>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Map Placeholder */}
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Find Us
              </Typography>
              <Box
                sx={{
                  height: 250,
                  backgroundColor: '#f5f5f5',
                  borderRadius: 3,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px dashed #ddd'
                }}
              >
                <Typography color="text.secondary">
                  Interactive Map Coming Soon
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Contact Form */}
          <Grid item xs={12} md={6}>
            <Card sx={{ p: 4, borderRadius: 3 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
                Send us a Message
              </Typography>

              {submitted && (
                <Alert severity="success" sx={{ mb: 3 }}>
                  Thank you for your message! We'll get back to you within 24 hours.
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Your Name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      variant="outlined"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      variant="outlined"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      variant="outlined"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Your Message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      multiline
                      rows={6}
                      variant="outlined"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      startIcon={<Send />}
                      sx={{
                        backgroundColor: 'var(--color-primary)',
                        px: 4,
                        py: 1.5,
                        fontSize: '1rem',
                        textTransform: 'none',
                        '&:hover': {
                          backgroundColor: 'var(--color-primary-dark)',
                        },
                      }}
                    >
                      Send Message
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Card>

            {/* FAQ Section */}
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Frequently Asked Questions
              </Typography>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                    What are your delivery hours?
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    We deliver Monday through Saturday from 8AM to 6PM. Same-day delivery is available for orders placed before 2PM.
                  </Typography>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                    Do you offer organic certification?
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Yes! All our products are certified organic by USDA-approved certifying agencies. Certificates are available upon request.
                  </Typography>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                    What's your return policy?
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    We offer a 100% satisfaction guarantee. If you're not happy with your order, contact us within 24 hours for a full refund or replacement.
                  </Typography>
                </Box>
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Contact;
