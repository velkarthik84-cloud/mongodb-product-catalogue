// indexes.js
// Run this FIFTH — creates indexes

db = db.getSiblingDB('product_catalogue');

print('\n════════════════════════════════════════');
print('Creating Indexes');
print('════════════════════════════════════════');

// Index on category — speeds up category filter queries
db.products.createIndex(
  { category: 1 },
  { name: 'idx_category' }
);
print('✅ Index created: category');

// Index on price — speeds up price range queries
db.products.createIndex(
  { price: 1 },
  { name: 'idx_price' }
);
print('✅ Index created: price');

// Index on product_id in reviews
db.reviews.createIndex(
  { product_id: 1 },
  { name: 'idx_product_id' }
);
print('✅ Index created: product_id');

// Compound index — speeds up rating queries per product
db.reviews.createIndex(
  { product_id: 1, rating: -1 },
  { name: 'idx_product_rating' }
);
print('✅ Index created: product_id + rating');

// Show all indexes
print('\n── Products Indexes ──');
db.products.getIndexes().forEach(
  i => print(JSON.stringify(i.name))
);

print('\n── Reviews Indexes ──');
db.reviews.getIndexes().forEach(
  i => print(JSON.stringify(i.name))
);