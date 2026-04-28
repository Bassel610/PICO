import { Component } from 'react';
import { Box, Typography, Button, Alert, Container } from '@mui/material';
import { Refresh, Home, BugReport } from '@mui/icons-material';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false, 
      error: null, 
      errorInfo: null 
    };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error details
    this.setState({
      error: error,
      errorInfo: errorInfo
    });

    // Log to console in development
    if (import.meta.env.DEV) {
      console.error('Error Boundary caught an error:', error, errorInfo);
    }

    // In production, you could send this to an error reporting service
    // Example: Sentry.captureException(error, { extra: errorInfo });
  }

  handleRefresh = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <Container maxWidth="md" sx={{ py: 8 }}>
          <Box sx={{ textAlign: 'center' }}>
            {/* Error Icon */}
            <BugReport 
              sx={{ 
                fontSize: 80, 
                color: 'error.main', 
                mb: 3 
              }} 
            />

            {/* Error Title */}
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
              Oops! Something went wrong
            </Typography>

            {/* Error Description */}
            <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
              We're sorry for the inconvenience. The page encountered an unexpected error.
            </Typography>

            {/* Error Alert */}
            <Alert severity="error" sx={{ mb: 4, textAlign: 'left' }}>
              <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                Error Details:
              </Typography>
              <Typography variant="body2" sx={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>
                {this.state.error && this.state.error.toString()}
              </Typography>
              
              {import.meta.env.DEV && this.state.errorInfo && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                    Component Stack:
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      fontFamily: 'monospace', 
                      fontSize: '0.75rem',
                      whiteSpace: 'pre-wrap',
                      maxHeight: 200,
                      overflow: 'auto',
                      backgroundColor: 'grey.100',
                      p: 1,
                      borderRadius: 1
                    }}
                  >
                    {this.state.errorInfo.componentStack}
                  </Typography>
                </Box>
              )}
            </Alert>

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                startIcon={<Refresh />}
                onClick={this.handleRefresh}
                sx={{
                  backgroundColor: 'var(--color-primary)',
                  '&:hover': {
                    backgroundColor: 'var(--color-primary-dark)',
                  },
                }}
              >
                Refresh Page
              </Button>
              
              <Button
                variant="outlined"
                startIcon={<Home />}
                onClick={this.handleGoHome}
                sx={{
                  borderColor: 'var(--color-primary)',
                  color: 'var(--color-primary)',
                  '&:hover': {
                    borderColor: 'var(--color-primary-dark)',
                    backgroundColor: 'var(--color-secondary-light)',
                  },
                }}
              >
                Go to Home
              </Button>
            </Box>

            {/* Help Text */}
            <Typography variant="body2" color="text.secondary" sx={{ mt: 4 }}>
              If this problem persists, please contact our support team.
            </Typography>
          </Box>
        </Container>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
