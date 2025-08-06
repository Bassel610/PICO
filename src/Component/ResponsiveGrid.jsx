import { Box, useTheme, useMediaQuery } from '@mui/material';

const ResponsiveGrid = ({ 
  children, 
  columns = { xs: 1, sm: 2, md: 3, lg: 4 },
  spacing = { xs: 2, md: 3 },
  minItemWidth = 250,
  maxItemWidth = 400,
  autoFit = false,
  ...props 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  const getGridColumns = () => {
    if (autoFit) {
      return `repeat(auto-fit, minmax(${minItemWidth}px, ${maxItemWidth}px))`;
    }

    if (typeof columns === 'object') {
      if (isMobile) return `repeat(${columns.xs || 1}, 1fr)`;
      if (isTablet) return `repeat(${columns.sm || 2}, 1fr)`;
      return `repeat(${columns.md || 3}, 1fr)`;
    }

    return `repeat(${columns}, 1fr)`;
  };

  const getSpacing = () => {
    if (typeof spacing === 'object') {
      if (isMobile) return theme.spacing(spacing.xs || 2);
      return theme.spacing(spacing.md || 3);
    }
    return theme.spacing(spacing);
  };

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: getGridColumns(),
        gap: getSpacing(),
        width: '100%',
        justifyContent: autoFit ? 'center' : 'stretch',
        alignItems: 'start',
        ...props.sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

export default ResponsiveGrid;
