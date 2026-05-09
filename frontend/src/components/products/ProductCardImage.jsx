import { useState } from 'react';
import { Box, CardMedia, Typography } from '@mui/material';
import { PRODUCTS_TEXT } from '@/constants/products.text';

const PLACEHOLDER_SX = {
  position: 'absolute', inset: 0,
  backgroundColor: 'var(--color-neutral-100)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
};

const ProductCardImage = ({ src, alt, hovered }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <Box sx={{ position: 'relative', overflow: 'hidden' }}>
      <CardMedia
        component="img"
        height="240"
        image={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        sx={{
          transition: 'transform 0.3s ease',
          transform: hovered ? 'scale(1.05)' : 'scale(1)',
          opacity: loaded ? 1 : 0,
        }}
      />
      {!loaded && (
        <Box sx={PLACEHOLDER_SX}>
          <Typography variant="body2" color="text.secondary">{PRODUCTS_TEXT.loading}</Typography>
        </Box>
      )}
    </Box>
  );
};

export default ProductCardImage;
