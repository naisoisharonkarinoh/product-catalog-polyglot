use shop;

const pipeline = [
  { $unwind: "$ratings" },
  {
    $group: {
      _id: "$category",
      averageRating: { $avg: "$ratings" },
      ratingsCount: { $sum: 1 }
    }
  },
  { $sort: { averageRating: -1 } }
];

printjson(db.products.aggregate(pipeline).toArray());
