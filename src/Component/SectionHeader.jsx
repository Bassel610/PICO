import { Box, Typography, Button, Stack } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';

const SectionHeader = ({ 
  title, 
  subtitle, 
  description, 
  actionText, 
  onActionClick,
  centered = false,
  variant = 'default' 
}) => {
  return (
    <Box
      sx={{
        textAlign: centered ? 'center' : 'left',
        mb: { xs: 3, md: 4 },
        maxWidth: centered ? '600px' : 'none',
        mx: centered ? 'auto' : 0,
      }}
    >
      {subtitle && (
        <Typography
          variant="overline"
          sx={{
            color: 'var(--color-primary)',
            fontWeight: 600,
            letterSpacing: '0.1em',
            fontSize: '0.8rem',
            mb: 1,
            display: 'block',
          }}
        >
          {subtitle}
        </Typography>
      )}
      
      <Stack
        direction={{ xs: 'column', sm: centered ? 'column' : 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: centered ? 'center' : 'flex-end' }}
        spacing={2}
      >
        <Box>
          <Typography
            variant={variant === 'hero' ? 'h2' : 'h4'}
            sx={{
              fontWeight: 700,
              color: 'black',
              mb: description ? 1 : 0,
              fontSize: {
                xs: variant === 'hero' ? '2rem' : '1.5rem',
                md: variant === 'hero' ? '3rem' : '2rem',
              },
              lineHeight: 1.2,
            }}
          >
            {title}
          </Typography>
          
          {description && (
            <Typography
              variant="body1"
              sx={{
                color: 'var(--color-text-secondary)',
                fontSize: { xs: '0.9rem', md: '1rem' },
                lineHeight: 1.6,
                maxWidth: centered ? 'none' : '500px',
              }}
            >
              {description}
            </Typography>
          )}
        </Box>

        {actionText && onActionClick && (
          <Button
            variant="outlined"
            endIcon={<ArrowForward />}
            onClick={onActionClick}
            sx={{
              borderColor: 'var(--color-primary)',
              color: 'var(--color-primary)',
              fontWeight: 500,
              px: 3,
              py: 1,
              borderRadius: 2,
              textTransform: 'none',
              '&:hover': {
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                borderColor: 'var(--color-primary)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            {actionText}
          </Button>
        )}
      </Stack>
    </Box>
  );
};

export default SectionHeader;
