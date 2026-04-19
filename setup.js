// setup.js
// ═══════════════════════════════════════════
// Run this FIRST on a fresh MongoDB instance
// Creates database, collections, inserts data
// ═══════════════════════════════════════════

// Switch to our database
db = db.getSiblingDB('product_catalogue');

print('');
print('═══════════════════════════════════════');
print('  MongoDB Product Catalogue - Setup    ');
print('═══════════════════════════════════════');

// Drop existing collections for fresh start
db.products.drop();
db.reviews.drop();
print('✅ Cleared existing collections');

// ── CREATE COLLECTIONS ─────────────────────
db.createCollection('products');
db.createCollection('reviews');
print('✅ Collections created');

// ── INSERT PRODUCTS (insertMany) ───────────
db.products.insertMany([
  {
    name:     'Gaming Laptop',
    category: 'Electronics',
    price:    1299.99,
    stock:    25,
    specs: {
      brand:   'ASUS',
      ram:     '32GB',
      storage: '1TB SSD'
    },
    tags: ['laptop', 'gaming', 'high-performance']
  },
  {
    name:     'Wireless Mouse',
    category: 'Electronics',
    price:    49.99,
    stock:    100,
    specs: {
      brand:    'Logitech',
      wireless: true
    },
    tags: ['mouse', 'wireless', 'accessories']
  },
  {
    name:     'Standing Desk',
    category: 'Furniture',
    price:    349.99,
    stock:    15,
    specs: {
      material:   'Wood',
      adjustable: true
    },
    tags: ['desk', 'ergonomic', 'office']
  },
  {
    name:     'Mechanical Keyboard',
    category: 'Electronics',
    price:    129.99,
    stock:    60,
    specs: {
      brand:       'Keychron',
      switch_type: 'Brown'
    },
    tags: ['keyboard', 'mechanical', 'typing']
  },
  {
    name:     '4K Monitor',
    category: 'Electronics',
    price:    399.99,
    stock:    30,
    specs: {
      brand:        'LG',
      resolution:   '4K',
      refresh_rate: '144Hz'
    },
    tags: ['monitor', '4K', 'gaming']
  },
  {
    name:     'Office Chair',
    category: 'Furniture',
    price:    249.99,
    stock:    20,
    specs: {
      material:   'Mesh',
      adjustable: true
    },
    tags: ['chair', 'ergonomic', 'office']
  },
  {
    name:     'USB-C Hub',
    category: 'Accessories',
    price:    39.99,
    stock:    80,
    specs: {
      ports: 7,
      brand: 'Anker'
    },
    tags: ['hub', 'USB-C', 'accessories']
  },
  {
    name:     'Webcam HD',
    category: 'Electronics',
    price:    89.99,
    stock:    45,
    specs: {
      brand:      'Logitech',
      resolution: '1080p'
    },
    tags: ['webcam', 'camera', 'streaming']
  }
]);
print('✅ insertMany: 8 products inserted');

// ── INSERT ONE PRODUCT (insertOne) ─────────
db.products.insertOne({
  name:     'Laptop Stand',
  category: 'Accessories',
  price:    29.99,
  stock:    50,
  specs: {
    brand:    'Nexstand',
    material: 'Aluminium'
  },
  tags: ['stand', 'laptop', 'accessories']
});
print('✅ insertOne: 1 product inserted');

// ── GET PRODUCT IDs FOR REVIEWS ────────────
var laptop   = db.products.findOne({ name: 'Gaming Laptop' });
var mouse    = db.products.findOne({ name: 'Wireless Mouse' });
var keyboard = db.products.findOne({ name: 'Mechanical Keyboard' });
var monitor  = db.products.findOne({ name: '4K Monitor' });
var chair    = db.products.findOne({ name: 'Office Chair' });

// ── INSERT REVIEWS ─────────────────────────
db.reviews.insertMany([
  {
    product_id:    laptop._id,
    customer_name: 'Alice Johnson',
    rating:        5,
    comment:       'Incredible performance for gaming!',
    date:          new Date('2024-10-15')
  },
  {
    product_id:    laptop._id,
    customer_name: 'Bob Smith',
    rating:        4,
    comment:       'Great laptop, runs hot under load.',
    date:          new Date('2024-10-20')
  },
  {
    product_id:    laptop._id,
    customer_name: 'Carol White',
    rating:        5,
    comment:       'Best purchase I made this year.',
    date:          new Date('2024-11-01')
  },
  {
    product_id:    mouse._id,
    customer_name: 'David Brown',
    rating:        3,
    comment:       'Good mouse but battery drains fast.',
    date:          new Date('2024-10-25')
  },
  {
    product_id:    mouse._id,
    customer_name: 'Eve Davis',
    rating:        4,
    comment:       'Comfortable grip, works well.',
    date:          new Date('2024-11-05')
  },
  {
    product_id:    keyboard._id,
    customer_name: 'Frank Miller',
    rating:        5,
    comment:       'Best keyboard I have ever typed on.',
    date:          new Date('2024-11-10')
  },
  {
    product_id:    keyboard._id,
    customer_name: 'Grace Lee',
    rating:        4,
    comment:       'Satisfying clicks, very responsive.',
    date:          new Date('2024-11-12')
  },
  {
    product_id:    monitor._id,
    customer_name: 'Henry Wilson',
    rating:        5,
    comment:       'Colors are stunning, very sharp.',
    date:          new Date('2024-11-15')
  },
  {
    product_id:    monitor._id,
    customer_name: 'Iris Chen',
    rating:        4,
    comment:       'Great monitor, stand could be better.',
    date:          new Date('2024-11-18')
  },
  {
    product_id:    chair._id,
    customer_name: 'Jack Taylor',
    rating:        3,
    comment:       'Comfortable but armrests are flimsy.',
    date:          new Date('2024-11-20')
  }
]);
print('✅ insertMany: 10 reviews inserted');

print('');
print('═══════════════════════════════════════');
print('  Total Products : ' + db.products.countDocuments());
print('  Total Reviews  : ' + db.reviews.countDocuments());
print('  Setup Complete ✅');
print('  Run queries.js next');
print('═══════════════════════════════════════');