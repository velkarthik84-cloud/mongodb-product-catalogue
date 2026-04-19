// queries.js
// Run this SECOND — demonstrates all query operations

db = db.getSiblingDB('product_catalogue');

print('\n════════════════════════════════════════');
print('QUERY 1: All products in Electronics category');
print('════════════════════════════════════════');
db.products.find(
  { category: 'Electronics' },
  { name: 1, price: 1, stock: 1, _id: 0 }
).forEach(p => print(JSON.stringify(p)));


print('\n════════════════════════════════════════');
print('QUERY 2: All reviews for Gaming Laptop sorted by rating');
print('════════════════════════════════════════');
var laptop = db.products.findOne({ name: 'Gaming Laptop' });
db.reviews.find(
  { product_id: laptop._id },
  { customer_name: 1, rating: 1, comment: 1, _id: 0 }
).sort({ rating: -1 }).forEach(r => print(JSON.stringify(r)));


print('\n════════════════════════════════════════');
print('QUERY 3: Products with price between $50 and $400');
print('════════════════════════════════════════');
db.products.find(
  {
    price: {
      $gte: 50,   // greater than or equal to 50
      $lte: 400   // less than or equal to 400
    }
  },
  { name: 1, price: 1, category: 1, _id: 0 }
).sort({ price: 1 }).forEach(p => print(JSON.stringify(p)));


print('\n════════════════════════════════════════');
print('QUERY 4: Find one specific product by name');
print('════════════════════════════════════════');
var result = db.products.findOne(
  { name: 'Mechanical Keyboard' },
  { name: 1, price: 1, specs: 1, _id: 0 }
);
print(JSON.stringify(result));


print('\n════════════════════════════════════════');
print('QUERY 5: Products using $in operator');
print('════════════════════════════════════════');
db.products.find(
  { category: { $in: ['Furniture', 'Accessories'] } },
  { name: 1, category: 1, price: 1, _id: 0 }
).forEach(p => print(JSON.stringify(p)));


print('\n════════════════════════════════════════');
print('QUERY 6: Products with stock less than 30');
print('════════════════════════════════════════');
db.products.find(
  { stock: { $lt: 30 } },
  { name: 1, stock: 1, _id: 0 }
).sort({ stock: 1 }).forEach(p => print(JSON.stringify(p)));

print('\n════════════════════════════════════════');
print('QUERY 7: Using $eq operator');
print('════════════════════════════════════════');
db.products.find(
  { category: { $eq: 'Furniture' } },
  { name: 1, category: 1, price: 1, _id: 0 }
).forEach(p => print(JSON.stringify(p)));


print('\n════════════════════════════════════════');
print('QUERY 8: Using $gt operator');
print('════════════════════════════════════════');
db.products.find(
  { price: { $gt: 100 } },
  { name: 1, price: 1, _id: 0 }
).sort({ price: 1 })
.forEach(p => print(JSON.stringify(p)));