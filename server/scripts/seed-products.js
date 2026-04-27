// Seed Firestore `products` collection from src/data/products.js
// Usage: cd server && npm run seed
import 'dotenv/config';
import { db } from '../src/firebase.js';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);

async function loadProducts() {
  // products.js uses bundler image imports — fall back to fetching DummyJSON if it fails.
  try {
    const mod = await import(
      path.resolve(process.cwd(), '..', 'src', 'data', 'products.js')
    );
    return mod.products || [];
  } catch (e) {
    console.warn('Could not import src/data/products.js (likely uses bundler asset imports). Falling back to DummyJSON groceries.');
    const r = await fetch('https://dummyjson.com/products/category/groceries?limit=50');
    const data = await r.json();
    return data.products.map((p, i) => ({
      id: p.id,
      name: p.title,
      category: ['Fruits', 'Veggies', 'Herbs', 'Honey', 'Gift'][i % 5],
      price: p.price,
      originalPrice: p.price + p.price * (p.discountPercentage / 100),
      image: p.thumbnail,
      images: p.images,
      rating: p.rating,
      reviews: Math.floor(Math.random() * 200),
      description: p.description,
      inStock: p.stock > 0,
      stockQuantity: p.stock,
      brand: p.brand || 'Organic Farm',
      tags: p.tags || [],
      organic: true,
    }));
  }
}

async function main() {
  const products = await loadProducts();
  console.log(`Seeding ${products.length} products…`);
  const batch = db.batch();
  for (const p of products) {
    const id = String(p.id);
    const { id: _omit, ...data } = p;
    batch.set(db.collection('products').doc(id), data);
  }
  await batch.commit();
  console.log('✅ Done.');
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
