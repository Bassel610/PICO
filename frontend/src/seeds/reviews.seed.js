const review = (id, productId, author, rating, daysAgo, comment) => {
  const placedAt = new Date(Date.now() - daysAgo * 86400000).toISOString();
  return { id, productId, author, rating, placedAt, comment };
};

export const SEED_REVIEWS = [
  review('r-1', 'p-apple', 'Sarah J.', 5, 4, 'Crisp and sweet — these taste like the orchard. Will reorder.'),
  review('r-2', 'p-apple', 'Michael C.', 4, 12, 'Solid apples. A few were smaller than expected but flavor is great.'),
  review('r-3', 'p-banana', 'Lina M.', 5, 2, 'Perfect ripeness. Lasted the whole week.'),
  review('r-4', 'p-strawberry', 'Omar A.', 5, 6, 'Sweet, fragrant, no mush. Best berries I have had this year.'),
  review('r-5', 'p-salmon', 'James W.', 5, 9, 'Beautiful colour, clean flavour. Cooked to order on a weeknight.'),
  review('r-6', 'p-coffee', 'Jenna P.', 5, 3, 'Bright cup, chocolatey finish. My daily driver now.'),
  review('r-7', 'p-coffee', 'Demo U.', 4, 18, 'Lovely beans. Would prefer a slightly darker roast option.'),
  review('r-8', 'p-honey', 'Sara K.', 5, 5, 'Floral and golden. Tastes nothing like supermarket honey.'),
  review('r-9', 'p-avocado', 'Sara K.', 4, 11, 'Ripened on the counter in 2 days. Creamy.'),
  review('r-10', 'p-eggs', 'Lina M.', 5, 1, 'Bright orange yolks. Worth every penny.'),
];

export const reviewsForProduct = (productId) =>
  SEED_REVIEWS.filter((r) => r.productId === productId);
