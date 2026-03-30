const express = require('express');
const router = express.Router();
const db = require('./database');

// Get all products
router.get('/products', (req, res) => {
  const query = req.query.q;
  let sql = 'SELECT * FROM products';
  let params = [];

  if (query) {
    sql += ' WHERE name LIKE ?';
    params.push(`%${query}%`);
  }

  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Checkout
router.post('/checkout', (req, res) => {
  const { cart, total } = req.body;
  
  if (!cart || cart.length === 0) {
    return res.status(400).json({ error: "Cart is empty" });
  }

  const stmt = db.prepare("INSERT INTO orders (total, items) VALUES (?, ?)");
  stmt.run([total, JSON.stringify(cart)], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Order placed successfully!", orderId: this.lastID });
  });
  stmt.finalize();
});

module.exports = router;
