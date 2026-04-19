// aggregation.js
// Run this THIRD — demonstrates aggregation pipeline

db = db.getSiblingDB('product_catalogue');

print('\n════════════════════════════════════════');
print('AGGREGATION 1: Average rating per product');
print('════════════════════════════════════════');
db.reviews.aggregate([
  // Stage 1: Group reviews by product_id
  {
    $group: {
      _id:            '$product_id',
      average_rating: { $avg: '$rating' },
      total_reviews:  { $sum: 1 }
    }
  },
  // Stage 2: Join with products collection to get product name
  {
    $lookup: {
      from:         'products',
      localField:   '_id',
      foreignField: '_id',
      as:           'product'
    }
  },
  // Stage 3: Shape the output fields
  {
    $project: {
      _id:            0,
      product_name:   { $arrayElemAt: ['$product.name', 0] },
      average_rating: { $round: ['$average_rating', 1] },
      total_reviews:  1
    }
  },
  // Stage 4: Sort by highest rating first
  {
    $sort: { average_rating: -1 }
  }
]).forEach(r => print(JSON.stringify(r)));


print('\n════════════════════════════════════════');
print('AGGREGATION 2: Total stock value per category');
print('════════════════════════════════════════');
db.products.aggregate([
  // Stage 1: Group by category
  {
    $group: {
      _id:          '$category',
      total_stock:  { $sum: '$stock' },
      total_value:  { $sum: { $multiply: ['$price', '$stock'] } },
      product_count:{ $sum: 1 }
    }
  },
  // Stage 2: Shape the output
  {
    $project: {
      _id:           0,
      category:      '$_id',
      total_stock:   1,
      total_value:   { $round: ['$total_value', 2] },
      product_count: 1
    }
  },
  // Stage 3: Sort by total value
  {
    $sort: { total_value: -1 }
  }
]).forEach(r => print(JSON.stringify(r)));


print('\n════════════════════════════════════════');
print('AGGREGATION 3: Products with review count');
print('════════════════════════════════════════');
db.products.aggregate([
  // Stage 1: Join reviews into products
  {
    $lookup: {
      from:         'reviews',
      localField:   '_id',
      foreignField: 'product_id',
      as:           'reviews'
    }
  },
  // Stage 2: Add review count field
  {
    $project: {
      _id:          0,
      name:         1,
      category:     1,
      price:        1,
      review_count: { $size: '$reviews' }
    }
  },
  // Stage 3: Sort by most reviewed
  {
    $sort: { review_count: -1 }
  }
]).forEach(r => print(JSON.stringify(r)));
print('\n════════════════════════════════════════');
print('AGGREGATION 4: Using $match in pipeline');
print('════════════════════════════════════════');
db.products.aggregate([
  // Stage 1: $match filters documents first
  {
    $match: {
      category: 'Electronics'
    }
  },
  // Stage 2: $group groups filtered results
  {
    $group: {
      _id:           '$category',
      total_products: { $sum: 1 },
      average_price:  { $avg: '$price' },
      total_stock:    { $sum: '$stock' }
    }
  },
  // Stage 3: $project shapes the output
  {
    $project: {
      _id:            0,
      category:       '$_id',
      total_products: 1,
      average_price:  { $round: ['$average_price', 2] },
      total_stock:    1
    }
  }
]).forEach(r => print(JSON.stringify(r)));