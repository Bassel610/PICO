import { Box, Stack } from '@mui/material';

const MAIN_SX = { width: '100%', height: { xs: 250, md: 300 }, objectFit: 'cover', borderRadius: 2, mb: 2 };
const THUMB_SX = (active) => ({
  width: 60, height: 60, objectFit: 'cover', borderRadius: 1, cursor: 'pointer',
  border: active ? '2px solid var(--color-primary)' : '2px solid transparent',
  transition: 'border-color 0.2s',
});

const ProductGallery = ({ images, selected, onSelect, alt }) => (
  <Box sx={{ p: 3 }}>
    <Box component="img" src={images[selected]} alt={alt} sx={MAIN_SX} />
    {images.length > 1 && (
      <Stack direction="row" spacing={1} sx={{ overflowX: 'auto' }}>
        {images.map((image, index) => (
          <Box
            key={index}
            component="img"
            src={image}
            alt={`${alt} ${index + 1}`}
            onClick={() => onSelect(index)}
            sx={THUMB_SX(selected === index)}
          />
        ))}
      </Stack>
    )}
  </Box>
);

export default ProductGallery;
