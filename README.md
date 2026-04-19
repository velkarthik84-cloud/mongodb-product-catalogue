# MongoDB Product Catalogue

A document database for a product catalogue system built with MongoDB.
Assignment 2B — Deckzi Software Developer Pre-Recruitment Program — Section 2.

---

## Collections

| Collection | Documents | Description |
|---|---|---|
| products | 9 | Products with nested specs and tags |
| reviews | 10 | Customer reviews linked to products |
| Total | 19 | More than required 15 minimum |

---

## File Structure

mongodb-product-catalogue/
├── setup.js          ← Run FIRST — creates collections and inserts data
├── queries.js        ← Run SECOND — find and filter operations
├── aggregation.js    ← Run THIRD — pipeline aggregations
├── updates.js        ← Run FOURTH — update and delete operations
├── indexes.js        ← Run FIFTH — creates indexes
├── .gitignore
└── README.md

---

## Requirements

- MongoDB Community Server installed and running
- mongosh installed and added to PATH

---

## How to Run

### Step 1 — Start MongoDB
Open CMD as Administrator and type:
net start MongoDB

### Step 2 — Verify mongosh works
mongosh --version

### Step 3 — Clone the repository
git clone https://github.com/velkarthik84-cloud/mongodb-product-catalogue.git
cd mongodb-product-catalogue

### Step 4 — Run scripts in this exact order

Run setup first:
mongosh setup.js

Run queries second:
mongosh queries.js

Run aggregation third:
mongosh aggregation.js

Run updates fourth:
mongosh updates.js

Run indexes fifth:
mongosh indexes.js

---

## Important — Always Run setup.js First

setup.js automatically:
- Drops existing collections for fresh start
- Creates new collections
- Inserts all sample data

Works perfectly on any fresh MongoDB instance ✅

---

## Operations Demonstrated

| Operation | File |
|---|---|
| insertOne | setup.js |
| insertMany | setup.js |
| find and findOne | queries.js |
| Projection | queries.js |
| $eq $gt $lt $in operators | queries.js |
| updateOne and updateMany | updates.js |
| $set and $inc | updates.js |
| deleteOne and deleteMany | updates.js |
| $match $group $sort $project | aggregation.js |
| $lookup — join collections | aggregation.js |
| createIndex | indexes.js |

---

## Required Queries

| Required | File | Status |
|---|---|---|
| Products by category | queries.js | Done |
| Reviews by product sorted by rating | queries.js | Done |
| Average rating per product | aggregation.js | Done |
| Products in price range | queries.js | Done |
| Update stock count | updates.js | Done |

---

## Skills Demonstrated

- Document database concepts — collections documents BSON
- insertOne and insertMany
- find findOne and projection
- Filtering with $eq $gt $lt $in
- updateOne updateMany with $set and $inc
- deleteOne and deleteMany
- Aggregation pipeline — $match $group $sort $project $lookup
- createIndex for query performance