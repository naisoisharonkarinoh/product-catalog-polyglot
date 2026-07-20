# MongoDB Results

## Part B: Query Results

Query used:

- Category: Electronics
- Price less than 200
- Returned fields: name and price

Expected result:

- Wireless Mouse — 49.99
- USB-C Cable — 19.99

## Part C: Aggregation Pipeline Results

The aggregation pipeline unwound the ratings array and grouped by category.

Expected output:

- Electronics — average rating: 4.35, ratings count: 6
- Home — average rating: 4.55, ratings count: 4
- Books — average rating: 4.2, ratings count: 3
