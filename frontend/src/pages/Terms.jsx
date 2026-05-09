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

const Terms = ({ onBack }) => {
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
            Terms & Conditions
          </Typography>
        </Breadcrumbs>

        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h2" sx={{ fontWeight: 700, mb: 2, color: "var(--color-primary)", fontSize: { xs: "1.875rem", sm: "2.5rem", md: "3.75rem" } }}>
            Terms & Conditions
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Last updated: January 1, 2024
          </Typography>
        </Box>

        {/* Content */}
        <Stack spacing={4}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Agreement to Terms
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
              By accessing and using Pico Fresh's website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </Typography>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Use License
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
              Permission is granted to temporarily download one copy of the materials on Pico Fresh's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </Typography>
            <Box component="ul" sx={{ pl: 3 }}>
              <li>modify or copy the materials</li>
              <li>use the materials for any commercial purpose or for any public display</li>
              <li>attempt to reverse engineer any software contained on the website</li>
              <li>remove any copyright or other proprietary notations from the materials</li>
            </Box>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Product Information and Availability
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
              We strive to provide accurate product information, including descriptions, prices, and availability. However:
            </Typography>
            <Box component="ul" sx={{ pl: 3 }}>
              <li>Product availability may change without notice due to seasonal variations</li>
              <li>Prices are subject to change without prior notification</li>
              <li>We reserve the right to limit quantities purchased</li>
              <li>Product images are for illustration purposes and may vary from actual products</li>
            </Box>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Orders and Payment
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              Order Acceptance
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
              All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order for any reason, including but not limited to product availability, errors in product or pricing information, or suspected fraudulent activity.
            </Typography>
            
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              Payment Terms
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
              Payment is due at the time of order placement. We accept major credit cards, debit cards, and other payment methods as displayed during checkout. All payments are processed securely through encrypted connections.
            </Typography>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Delivery and Returns
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              Delivery Policy
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
              We offer delivery within our service area. Delivery times are estimates and may vary due to weather conditions, traffic, or other unforeseen circumstances. We are not liable for delays beyond our reasonable control.
            </Typography>
            
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              Return Policy
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
              Due to the perishable nature of our products, returns are generally not accepted. However, if you receive damaged or unsatisfactory products, please contact us within 24 hours of delivery for a refund or replacement.
            </Typography>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              User Accounts
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
              When you create an account with us, you must provide information that is accurate, complete, and current at all times. You are responsible for:
            </Typography>
            <Box component="ul" sx={{ pl: 3 }}>
              <li>Safeguarding your password and account information</li>
              <li>All activities that occur under your account</li>
              <li>Notifying us immediately of any unauthorized use</li>
              <li>Ensuring your contact information is up to date</li>
            </Box>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Prohibited Uses
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
              You may not use our service:
            </Typography>
            <Box component="ul" sx={{ pl: 3 }}>
              <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
              <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
              <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
              <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
              <li>To submit false or misleading information</li>
              <li>To upload or transmit viruses or any other type of malicious code</li>
            </Box>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Disclaimer
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
              The materials on Pico Fresh's website are provided on an 'as is' basis. Pico Fresh makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </Typography>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Limitations
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
              In no event shall Pico Fresh or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Pico Fresh's website, even if Pico Fresh or an authorized representative has been notified orally or in writing of the possibility of such damage.
            </Typography>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Governing Law
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
              These terms and conditions are governed by and construed in accordance with the laws of California, United States, and you irrevocably submit to the exclusive jurisdiction of the courts in that state or location.
            </Typography>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Changes to Terms
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
              Pico Fresh reserves the right to revise these terms of service at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
            </Typography>
          </Box>

          <Divider />

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Contact Information
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
              If you have any questions about these Terms & Conditions, please contact us:
            </Typography>
            <Box>
              <Typography variant="body1"><strong>Email:</strong> legal@picofresh.com</Typography>
              <Typography variant="body1"><strong>Phone:</strong> +1 (555) 123-4567</Typography>
              <Typography variant="body1"><strong>Address:</strong> 123 Fresh Market St, Organic Valley, CA 90210</Typography>
            </Box>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default Terms;
