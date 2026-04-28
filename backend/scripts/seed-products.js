/**
 * Seed script — populates Firestore with categories and products for Pico.
 * Run once: node scripts/seed-products.js
 * Re-running is safe: existing documents are overwritten by their slug/id.
 */

import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import admin from 'firebase-admin';

const __dir = dirname(fileURLToPath(import.meta.url));

// ── Firebase init ─────────────────────────────────────────────────────────────
const keyPath = resolve(__dir, '../serviceAccountKey.json');
const credential = admin.credential.cert(JSON.parse(readFileSync(keyPath, 'utf8')));

if (!admin.apps.length) admin.initializeApp({ credential });
const db = admin.firestore();
const FieldValue = admin.firestore.FieldValue;

// ── Categories ────────────────────────────────────────────────────────────────
const CATEGORIES = [
  {
    id: 'fruits',
    name: 'Fruits',
    slug: 'fruits',
    label: 'Fresh Fruits',
    description: 'Hand-picked seasonal fruits from certified organic farms.',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&q=80',
    order: 1,
  },
  {
    id: 'vegetables',
    name: 'Vegetables',
    slug: 'vegetables',
    label: 'Fresh Vegetables',
    description: 'Farm-fresh vegetables harvested at peak ripeness.',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80',
    order: 2,
  },
  {
    id: 'dairy',
    name: 'Dairy',
    slug: 'dairy',
    label: 'Dairy & Eggs',
    description: 'Organic dairy products from free-range, grass-fed animals.',
    image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400&q=80',
    order: 3,
  },
  {
    id: 'honey',
    name: 'Honey',
    slug: 'honey',
    label: 'Honey & Spreads',
    description: 'Raw, unprocessed honey from local beekeepers.',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80',
    order: 4,
  },
  {
    id: 'herbs',
    name: 'Herbs',
    slug: 'herbs',
    label: 'Fresh Herbs',
    description: 'Aromatic herbs grown without pesticides.',
    image: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=400&q=80',
    order: 5,
  },
];

// ── Products ──────────────────────────────────────────────────────────────────
const PRODUCTS = [
  // ── Fruits ──
  {
    name: 'Organic Strawberries',
    category: 'Fruits',
    price: 4.99,
    originalPrice: 6.49,
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500&q=80',
    rating: 4.8,
    reviews: 312,
    description: 'Sweet, sun-ripened strawberries picked at the height of the season. No pesticides, no wax coating — just pure berry goodness.',
    inStock: true,
    stockQuantity: 120,
    weight: '500g',
    origin: 'Local Farm, Al Ain',
    tags: ['organic', 'seasonal', 'bestseller'],
    nutritionFacts: { calories: 32, carbs: '7.7g', fiber: '2g', vitamin_c: '58.8mg' },
  },
  {
    name: 'Red Seedless Grapes',
    category: 'Fruits',
    price: 5.49,
    originalPrice: 7.0,
    image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=500&q=80',
    rating: 4.7,
    reviews: 198,
    description: 'Crisp, juicy red grapes with a natural sweetness. Certified organic and harvested at perfect ripeness.',
    inStock: true,
    stockQuantity: 90,
    weight: '1kg',
    origin: 'Egypt',
    tags: ['organic', 'no-seeds'],
    nutritionFacts: { calories: 69, carbs: '18g', fiber: '0.9g', potassium: '191mg' },
  },
  {
    name: 'Organic Medjool Dates',
    category: 'Fruits',
    price: 12.99,
    originalPrice: 15.5,
    image: 'https://images.unsplash.com/photo-1593637933565-b7f82f14e25c?w=500&q=80',
    rating: 4.9,
    reviews: 445,
    description: 'Premium Medjool dates — soft, caramel-rich, and naturally sweet. A heritage crop grown in the UAE lowlands.',
    inStock: true,
    stockQuantity: 200,
    weight: '1kg',
    origin: 'Al Ruwais, UAE',
    tags: ['organic', 'premium', 'bestseller', 'local'],
    nutritionFacts: { calories: 277, carbs: '75g', fiber: '7g', potassium: '696mg' },
  },
  {
    name: 'Mango Alphonso',
    category: 'Fruits',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=500&q=80',
    rating: 4.8,
    reviews: 267,
    description: 'The king of mangoes. Alphonso mangoes are renowned for their rich aroma, buttery texture, and intense sweetness.',
    inStock: true,
    stockQuantity: 60,
    weight: '1kg (approx. 4 pieces)',
    origin: 'India',
    tags: ['organic', 'seasonal', 'premium'],
    nutritionFacts: { calories: 60, carbs: '15g', fiber: '1.6g', vitamin_c: '36mg' },
  },
  {
    name: 'Green Apples (Granny Smith)',
    category: 'Fruits',
    price: 3.99,
    originalPrice: 5.0,
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&q=80',
    rating: 4.5,
    reviews: 180,
    description: 'Tart, firm Granny Smith apples perfect for snacking or baking. Certified organic with no artificial coatings.',
    inStock: true,
    stockQuantity: 150,
    weight: '1kg',
    origin: 'South Africa',
    tags: ['organic', 'baking'],
    nutritionFacts: { calories: 52, carbs: '14g', fiber: '2.4g', vitamin_c: '4.6mg' },
  },
  {
    name: 'Papaya (Solo Sunrise)',
    category: 'Fruits',
    price: 5.99,
    image: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=500&q=80',
    rating: 4.6,
    reviews: 134,
    description: 'Fragrant Solo Sunrise papayas with vibrant orange flesh. Rich in digestive enzymes and vitamins A and C.',
    inStock: true,
    stockQuantity: 45,
    weight: 'Approx. 400–600g each',
    origin: 'Thailand',
    tags: ['organic', 'tropical'],
    nutritionFacts: { calories: 43, carbs: '11g', fiber: '1.7g', vitamin_c: '60mg' },
  },

  // ── Vegetables ──
  {
    name: 'Baby Spinach',
    category: 'Vegetables',
    price: 2.99,
    originalPrice: 3.99,
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&q=80',
    rating: 4.7,
    reviews: 221,
    description: 'Tender baby spinach leaves, triple-washed and ready to eat. Packed with iron, folate, and vitamins K and A.',
    inStock: true,
    stockQuantity: 180,
    weight: '200g',
    origin: 'Local Greenhouse, Dubai',
    tags: ['organic', 'ready-to-eat', 'local'],
    nutritionFacts: { calories: 23, carbs: '3.6g', fiber: '2.2g', iron: '2.7mg' },
  },
  {
    name: 'Cherry Tomatoes (Mixed)',
    category: 'Vegetables',
    price: 3.49,
    image: 'https://images.unsplash.com/photo-1607305387299-a3d9611cd469?w=500&q=80',
    rating: 4.6,
    reviews: 189,
    description: 'A colourful mix of red, yellow, and orange cherry tomatoes bursting with flavour. Vine-ripened for maximum sweetness.',
    inStock: true,
    stockQuantity: 100,
    weight: '400g',
    origin: 'Local Greenhouse, Sharjah',
    tags: ['organic', 'local', 'colourful'],
    nutritionFacts: { calories: 18, carbs: '3.9g', fiber: '1.2g', vitamin_c: '13.7mg' },
  },
  {
    name: 'Organic Broccoli',
    category: 'Vegetables',
    price: 2.49,
    image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500&q=80',
    rating: 4.5,
    reviews: 156,
    description: 'Firm, dark-green broccoli crowns with tightly packed florets. Harvested at peak nutritional value.',
    inStock: true,
    stockQuantity: 80,
    weight: 'Approx. 500g',
    origin: 'Morocco',
    tags: ['organic', 'superfood'],
    nutritionFacts: { calories: 34, carbs: '6.6g', fiber: '2.6g', vitamin_c: '89.2mg' },
  },
  {
    name: 'Organic Carrots',
    category: 'Vegetables',
    price: 1.99,
    originalPrice: 2.5,
    image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500&q=80',
    rating: 4.4,
    reviews: 142,
    description: 'Sweet, crunchy carrots with a vibrant orange colour. Great raw, roasted, or juiced.',
    inStock: true,
    stockQuantity: 200,
    weight: '1kg',
    origin: 'Jordan',
    tags: ['organic', 'snack'],
    nutritionFacts: { calories: 41, carbs: '9.6g', fiber: '2.8g', vitamin_a: '835µg' },
  },
  {
    name: 'Zucchini (Courgette)',
    category: 'Vegetables',
    price: 2.29,
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80',
    rating: 4.3,
    reviews: 98,
    description: 'Tender green zucchini with a mild, slightly sweet flavour. Ideal for grilling, spiralizing, or stuffing.',
    inStock: true,
    stockQuantity: 70,
    weight: '500g',
    origin: 'Local Farm, Al Ain',
    tags: ['organic', 'local'],
    nutritionFacts: { calories: 17, carbs: '3.1g', fiber: '1g', potassium: '261mg' },
  },
  {
    name: 'Red Bell Peppers',
    category: 'Vegetables',
    price: 3.29,
    image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500&q=80',
    rating: 4.6,
    reviews: 167,
    description: 'Vibrant red bell peppers — crisp, sweet, and loaded with vitamin C. The sweetest of the pepper family.',
    inStock: true,
    stockQuantity: 90,
    weight: '3 pieces (approx. 500g)',
    origin: 'Netherlands',
    tags: ['organic', 'vitamin-c'],
    nutritionFacts: { calories: 31, carbs: '7.2g', fiber: '2.5g', vitamin_c: '190mg' },
  },

  // ── Dairy ──
  {
    name: 'Organic Full-Fat Milk',
    category: 'Dairy',
    price: 4.49,
    originalPrice: 5.2,
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&q=80',
    rating: 4.7,
    reviews: 289,
    description: 'Creamy, full-fat organic milk from grass-fed cows. No added hormones, no preservatives — just pure milk.',
    inStock: true,
    stockQuantity: 150,
    weight: '1 Litre',
    origin: 'UAE',
    tags: ['organic', 'grass-fed', 'local'],
    nutritionFacts: { calories: 61, protein: '3.2g', fat: '3.3g', calcium: '113mg' },
  },
  {
    name: 'Greek Yogurt (Plain)',
    category: 'Dairy',
    price: 3.99,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&q=80',
    rating: 4.8,
    reviews: 310,
    description: 'Thick, strained Greek yogurt with a tangy flavour. High in protein, low in sugar. Excellent for breakfast or cooking.',
    inStock: true,
    stockQuantity: 120,
    weight: '400g',
    origin: 'UAE',
    tags: ['organic', 'high-protein', 'probiotic'],
    nutritionFacts: { calories: 59, protein: '10g', fat: '0.4g', calcium: '110mg' },
  },
  {
    name: 'Free-Range Eggs',
    category: 'Dairy',
    price: 6.49,
    originalPrice: 7.5,
    image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500&q=80',
    rating: 4.9,
    reviews: 423,
    description: 'Eggs from hens that roam freely on organic pastures. Rich golden yolks and superior flavour.',
    inStock: true,
    stockQuantity: 300,
    weight: '12 eggs',
    origin: 'Local Farm, Al Ain',
    tags: ['organic', 'free-range', 'local', 'bestseller'],
    nutritionFacts: { calories: 143, protein: '13g', fat: '10g', vitamin_d: '2µg' },
  },
  {
    name: 'Labneh (Strained Yogurt)',
    category: 'Dairy',
    price: 4.99,
    image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=500&q=80',
    rating: 4.7,
    reviews: 178,
    description: 'Traditional Middle-Eastern labneh — creamy, tangy, and rich. Perfect spread on bread or as a dip with olive oil.',
    inStock: true,
    stockQuantity: 85,
    weight: '500g',
    origin: 'UAE',
    tags: ['organic', 'local', 'traditional'],
    nutritionFacts: { calories: 100, protein: '6g', fat: '8g', calcium: '140mg' },
  },

  // ── Honey ──
  {
    name: 'Sidr Raw Honey',
    category: 'Honey',
    price: 24.99,
    originalPrice: 29.5,
    image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=500&q=80',
    rating: 5.0,
    reviews: 512,
    description: 'Rare Sidr honey from the ancient Sidr tree, harvested by Yemeni beekeepers using traditional methods. Known for its dark colour, thick texture, and powerful antioxidants.',
    inStock: true,
    stockQuantity: 50,
    weight: '500g',
    origin: 'Hadramout, Yemen',
    tags: ['raw', 'premium', 'bestseller', 'medicinal'],
    nutritionFacts: { calories: 304, carbs: '82g', antioxidants: 'High', enzymes: 'Active' },
  },
  {
    name: 'Wildflower Honey',
    category: 'Honey',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1550411294-5c8ac38699d2?w=500&q=80',
    rating: 4.7,
    reviews: 234,
    description: 'Light, floral honey collected from wildflower meadows. Unfiltered and cold-extracted to preserve all natural enzymes.',
    inStock: true,
    stockQuantity: 100,
    weight: '350g',
    origin: 'Oman',
    tags: ['raw', 'unfiltered', 'local'],
    nutritionFacts: { calories: 304, carbs: '82g', antioxidants: 'Moderate' },
  },
  {
    name: 'Black Seed Honey',
    category: 'Honey',
    price: 18.5,
    image: 'https://images.unsplash.com/photo-1546422401-ae71c76f7c99?w=500&q=80',
    rating: 4.8,
    reviews: 196,
    description: 'Pure wildflower honey blended with cold-pressed black seed (Nigella Sativa) oil. A potent combination celebrated across centuries of traditional medicine.',
    inStock: true,
    stockQuantity: 70,
    weight: '500g',
    origin: 'Saudi Arabia',
    tags: ['raw', 'medicinal', 'traditional'],
    nutritionFacts: { calories: 310, carbs: '80g', thymoquinone: 'Present' },
  },

  // ── Herbs ──
  {
    name: 'Fresh Mint',
    category: 'Herbs',
    price: 1.49,
    image: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=500&q=80',
    rating: 4.6,
    reviews: 145,
    description: 'Fragrant fresh mint, freshly harvested and cold-chain shipped. Perfect for teas, salads, and Middle-Eastern dishes.',
    inStock: true,
    stockQuantity: 200,
    weight: '100g bunch',
    origin: 'Local Greenhouse, Dubai',
    tags: ['organic', 'fresh', 'local'],
    nutritionFacts: { calories: 44, fiber: '8g', vitamin_a: '212µg', iron: '5.1mg' },
  },
  {
    name: 'Organic Basil',
    category: 'Herbs',
    price: 1.99,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80',
    rating: 4.5,
    reviews: 118,
    description: 'Sweet Genovese basil with large, aromatic leaves. The foundation of great pesto, caprese salads, and pasta sauces.',
    inStock: true,
    stockQuantity: 160,
    weight: '80g bunch',
    origin: 'Local Greenhouse, Sharjah',
    tags: ['organic', 'fresh', 'local'],
    nutritionFacts: { calories: 23, fiber: '1.6g', vitamin_k: '414µg', calcium: '177mg' },
  },
  {
    name: 'Fresh Parsley',
    category: 'Herbs',
    price: 1.29,
    image: 'https://images.unsplash.com/photo-1590005354167-6da97870c757?w=500&q=80',
    rating: 4.4,
    reviews: 102,
    description: 'Flat-leaf Italian parsley with a clean, bright flavour. Essential for tabbouleh, soups, and as a garnish.',
    inStock: true,
    stockQuantity: 220,
    weight: '100g bunch',
    origin: 'Local Greenhouse, Dubai',
    tags: ['organic', 'fresh', 'local'],
    nutritionFacts: { calories: 36, fiber: '3.3g', vitamin_c: '133mg', vitamin_k: '1640µg' },
  },
  {
    name: 'Fresh Rosemary',
    category: 'Herbs',
    price: 1.79,
    image: 'https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=500&q=80',
    rating: 4.6,
    reviews: 89,
    description: 'Fragrant rosemary sprigs with woody stems and needle-like leaves. Excellent for roasting, marinades, and focaccia.',
    inStock: true,
    stockQuantity: 130,
    weight: '50g bunch',
    origin: 'Morocco',
    tags: ['organic', 'aromatic'],
    nutritionFacts: { calories: 131, fiber: '14g', calcium: '317mg', iron: '6.65mg' },
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
async function seedCategories() {
  const col = db.collection('categories');
  let count = 0;
  for (const cat of CATEGORIES) {
    const { id, ...data } = cat;
    await col.doc(id).set({ ...data, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    count++;
    process.stdout.write(`  ✓ category: ${cat.name}\n`);
  }
  return count;
}

async function seedProducts() {
  const col = db.collection('products');
  let count = 0;
  for (const product of PRODUCTS) {
    await col.add({ ...product, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
    count++;
    process.stdout.write(`  ✓ product: ${product.name}\n`);
  }
  return count;
}

// ── Main ──────────────────────────────────────────────────────────────────────
(async () => {
  try {
    console.log('\nSeeding categories…');
    const cats = await seedCategories();

    console.log('\nSeeding products…');
    const prods = await seedProducts();

    console.log(`\nDone — ${cats} categories, ${prods} products written to Firestore.\n`);
    process.exit(0);
  } catch (err) {
    console.error('\nSeed failed:', err.message);
    process.exit(1);
  }
})();
