const EMOJI = {
  Fruits: '🍎',
  Veggies: '🥦',
  Dairy: '🥛',
  Bakery: '🥖',
  Meats: '🥩',
  Seafood: '🐟',
  Pantry: '🫙',
  Beverages: '🧃',
  Frozen: '🧊',
};

// Inline SVG, so sample images never depend on another server.
export const placeholder = (label, category, emoji = EMOJI[category]) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><rect width="600" height="600" fill="#fdecec"/><text x="300" y="330" font-size="200" text-anchor="middle">${emoji || '🛒'}</text><text x="300" y="440" font-size="38" font-family="Inter,sans-serif" font-weight="600" fill="#A61A35" text-anchor="middle">${label}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};
