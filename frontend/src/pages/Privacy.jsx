import {
  Box,
  Container,
  Typography,
  Breadcrumbs,
  Link,
  Stack,
  Divider,
} from '@mui/material';
import {
  ArrowBack,
  NavigateNext,
} from '@mui/icons-material';

const Privacy = ({ onBack }) => {
  const handleBackToHome = () => {
    onBack?.();
  };

  return (
    <Box sx={{ py: { xs: 2, md: 4 }, minHeight: '100vh', backgroundColor: 'var(--color-background-light)' }}>
      <Container maxWidth="md">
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
            Privacy Policy
          </Typography>
        </Breadcrumbs>

        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h2" sx={{ fontWeight: 700, mb: 2, color: "var(--color-primary)", fontSize: { xs: "1.875rem", sm: "2.5rem", md: "3.75rem" } }}>
            Privacy Policy
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Last updated: January 1, 2024
          </Typography>
        </Box>

        {/* Content */}
        <Stack spacing={4}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Introduction
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
              At Pico Fresh ("we," "our," or "us"), we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
              By using our services, you agree to the collection and use of information in accordance with this policy.
            </Typography>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Information We Collect
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              Personal Information
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
              We may collect personal information that you provide directly to us, including:
            </Typography>
            <Box component="ul" sx={{ pl: 3, mb: 2 }}>
              <li>Name and contact information (email, phone, address)</li>
              <li>Payment information (credit card details, billing address)</li>
              <li>Account credentials (username, password)</li>
              <li>Order history and preferences</li>
              <li>Communication preferences</li>
            </Box>
            
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              Automatically Collected Information
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
              When you visit our website, we automatically collect certain information:
            </Typography>
            <Box component="ul" sx={{ pl: 3 }}>
              <li>IP address and device information</li>
              <li>Browser type and version</li>
              <li>Pages visited and time spent on our site</li>
              <li>Referring website information</li>
              <li>Cookies and similar tracking technologies</li>
            </Box>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              How We Use Your Information
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
              We use the information we collect for various purposes, including:
            </Typography>
            <Box component="ul" sx={{ pl: 3 }}>
              <li>Processing and fulfilling your orders</li>
              <li>Providing customer support and responding to inquiries</li>
              <li>Personalizing your shopping experience</li>
              <li>Sending promotional emails and marketing communications</li>
              <li>Improving our website and services</li>
              <li>Preventing fraud and ensuring security</li>
              <li>Complying with legal obligations</li>
            </Box>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Information Sharing and Disclosure
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
              We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:
            </Typography>
            <Box component="ul" sx={{ pl: 3 }}>
              <li><strong>Service Providers:</strong> With trusted third-party vendors who help us operate our business</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              <li><strong>Consent:</strong> With your explicit consent for specific purposes</li>
            </Box>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Data Security
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
              We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers, and regular security assessments. However, no method of transmission over the internet is 100% secure.
            </Typography>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Your Rights and Choices
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
              You have certain rights regarding your personal information:
            </Typography>
            <Box component="ul" sx={{ pl: 3 }}>
              <li><strong>Access:</strong> Request access to your personal information</li>
              <li><strong>Correction:</strong> Request correction of inaccurate information</li>
              <li><strong>Deletion:</strong> Request deletion of your personal information</li>
              <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
              <li><strong>Data Portability:</strong> Request a copy of your data in a portable format</li>
            </Box>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Cookies and Tracking Technologies
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
              We use cookies and similar technologies to enhance your browsing experience, analyze website traffic, and personalize content. You can control cookie settings through your browser preferences, though disabling cookies may affect website functionality.
            </Typography>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Children's Privacy
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
              Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.
            </Typography>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Changes to This Privacy Policy
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. We encourage you to review this Privacy Policy periodically.
            </Typography>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Contact Us
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
              If you have any questions about this Privacy Policy or our privacy practices, please contact us:
            </Typography>
            <Box>
              <Typography variant="body1"><strong>Email:</strong> privacy@picofresh.com</Typography>
              <Typography variant="body1"><strong>Phone:</strong> +1 (555) 123-4567</Typography>
              <Typography variant="body1"><strong>Address:</strong> 123 Fresh Market St, Organic Valley, CA 90210</Typography>
            </Box>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default Privacy;
