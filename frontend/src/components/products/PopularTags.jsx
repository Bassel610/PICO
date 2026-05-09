import { Typography, Stack, Chip } from '@mui/material';
import { POPULAR_TAGS, PRODUCTS_TEXT } from '@/constants/products.text';

const TAG_SX = {
  textTransform: 'capitalize',
  '&:hover': { backgroundColor: 'var(--color-secondary)', borderColor: 'var(--color-primary)' },
};

const PopularTags = ({ onSelect }) => (
  <>
    <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>{PRODUCTS_TEXT.popularTags}</Typography>
    <Stack direction="row" flexWrap="wrap" gap={1}>
      {POPULAR_TAGS.map((tag) => (
        <Chip key={tag} label={tag} size="small" variant="outlined" onClick={() => onSelect?.(tag)} sx={TAG_SX} />
      ))}
    </Stack>
  </>
);

export default PopularTags;
