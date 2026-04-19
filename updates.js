// updates.js
// Run this FOURTH — demonstrates updates and deletes

db = db.getSiblingDB('product_catalogue');

print('\n════════════════════════════════════════');
print('UPDATE 1: Update stock of one product');
print('════════════════════════════════════════');
db.products.updateOne(
  { name: 'Wireless Mouse' },
  { $set: { stock: 95 } }
);
var updated = db.products.findOne(
  { name: 'Wireless Mouse' },
  { name: 1, stock: 1, _id: 0 }
);
print('Updated: ' + JSON.stringify(updated));


print('\n════════════════════════════════════════');
print('UPDATE 2: Add sale field to all Electronics');
print('════════════════════════════════════════');
db.products.updateMany(
  { category: 'Electronics' },
  { $set: { on_sale: true } }
);
print('Electronics on sale: ' +
  db.products.countDocuments({ on_sale: true })
);


print('\n════════════════════════════════════════');
print('UPDATE 3: Increase price by $10 for Furniture');
print('════════════════════════════════════════');
db.products.updateMany(
  { category: 'Furniture' },
  { $inc: { price: 10 } }  // $inc increases a value
);
db.products.find(
  { category: 'Furniture' },
  { name: 1, price: 1, _id: 0 }
).forEach(p => print(JSON.stringify(p)));


print('\n════════════════════════════════════════');
print('DELETE 1: Delete one review');
print('════════════════════════════════════════');
var beforeCount = db.reviews.countDocuments();
db.reviews.deleteOne({ customer_name: 'Jack Taylor' });
var afterCount = db.reviews.countDocuments();
print('Before: ' + beforeCount + ' reviews');
print('After:  ' + afterCount  + ' reviews');


print('\n════════════════════════════════════════');
print('DELETE 2: Delete reviews with rating below 4');
print('════════════════════════════════════════');
var lowRatings = db.reviews.countDocuments({ rating: { $lt: 4 } });
db.reviews.deleteMany({ rating: { $lt: 4 } });
print('Deleted ' + lowRatings + ' low rating reviews');
print('Remaining reviews: ' + db.reviews.countDocuments());