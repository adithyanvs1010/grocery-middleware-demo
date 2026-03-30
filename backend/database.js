const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./grocery.db');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    description TEXT,
    price REAL,
    image TEXT,
    category TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    total REAL,
    items TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Insert seed data if empty
  db.get("SELECT COUNT(*) AS count FROM products", (err, row) => {
    if (err) console.error(err);
    if (row && row.count === 0) {
      const stmt = db.prepare("INSERT INTO products (name, description, price, image, category) VALUES (?, ?, ?, ?, ?)");
      const seeds = [
        ['Organic Bananas', 'Fresh organic bananas from Ecuador', 2.99, 'https://images.unsplash.com/photo-1571501679680-de32f1e7aad4?w=500&q=80', 'Fruit'],
        ['Whole Milk', '1 Gallon Whole Milk', 3.49, 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&q=80', 'Dairy'],
        ['Sourdough Bread', 'Freshly baked sourdough loaf', 4.99, 'https://images.unsplash.com/photo-1585445490387-f47934b73b54?w=500&q=80', 'Bakery'],
        ['Avocado', 'Hass Avocado', 1.50, 'https://images.unsplash.com/photo-1523049673857-eab9e6dcfddf?w=500&q=80', 'Vegetable'],
        ['Free-Range Eggs', 'Dozen large brown eggs', 5.99, 'https://images.unsplash.com/photo-1587486913049-53fc88980cfc?w=500&q=80', 'Dairy'],
        ['Apple', 'Crisp Gala Apple', 0.89, 'https://images.unsplash.com/photo-1560806887-1e4cd0b6fac6?w=500&q=80', 'Fruit']
      ];
      seeds.forEach(s => stmt.run(s));
      stmt.finalize();
      console.log('Database seeded with initial products.');
    }
  });
});

module.exports = db;
