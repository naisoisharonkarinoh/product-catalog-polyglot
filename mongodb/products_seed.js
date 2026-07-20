use shop;

db.products.deleteMany({});

const products = [
  {
    name: "Laptop",
    category: "Electronics",
    price: 1299.99,
    stockQuantity: 18,
    tags: ["computer", "portable", "gaming"],
    ratings: [4.8, 4.7, 4.9]
  },
  {
    name: "Wireless Mouse",
    category: "Electronics",
    price: 49.99,
    stockQuantity: 42,
    tags: ["accessory", "wireless", "office"],
    ratings: [4.4, 4.2, 4.6]
  },
  {
    name: "USB-C Cable",
    category: "Electronics",
    price: 19.99,
    stockQuantity: 120,
    tags: ["accessory", "cable", "charging"],
    ratings: [4.1, 4.3, 4.0]
  },
  {
    name: "Coffee Maker",
    category: "Home",
    price: 89.99,
    stockQuantity: 24,
    tags: ["kitchen", "appliance", "brew"],
    ratings: [4.5, 4.6, 4.4]
  },
  {
    name: "Ergonomic Chair",
    category: "Home",
    price: 249.99,
    stockQuantity: 15,
    tags: ["office", "comfort", "furniture"],
    ratings: [4.7, 4.8, 4.6]
  },
  {
    name: "Novel",
    category: "Books",
    price: 14.99,
    stockQuantity: 80,
    tags: ["fiction", "paperback", "reading"],
    ratings: [4.2, 4.3, 4.1]
  }
];

db.products.insertMany(products);
print("Inserted " + products.length + " products into the shop catalog.");
