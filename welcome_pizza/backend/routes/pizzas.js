const express = require('express');
const router = express.Router();
const db = require('../config/db');
const bcrypt = require('bcryptjs');

// ADD PIZZA
router.post('/add-pizza', async (req, res) => {
  const { name, price, description, image_url, deal_type } = req.body;

  try {
    const sql = 'INSERT INTO pizzas (name, price, description, image_url, deal_type) VALUES (?, ?, ?, ?, ?)';
    const [result] = await db.query(sql, [name, price, description, image_url, deal_type]);

    res.status(201).json({ message: 'Pizza added successfully', id: result.insertId });
  } catch (error) {
    console.error('Add pizza error:', error);
    res.status(500).json({ message: 'Failed to add pizza' });
  }
});

// GET PIZZAS BY DEAL TYPE
router.get('/pizzas/:dealType', async (req, res) => {
  const { dealType } = req.params;
  const validTypes = ['daily', 'value', 'premium', 'grandbox' , 'mybox' , 'couple' , 'family', 'drink' , 'chicken' , 'bread'];
  console.log('🔥 API HIT:', req.params.dealType);
  if (!validTypes.includes(dealType)) {
    return res.status(400).json({ error: 'Invalid deal type' });
  }

  try {
    const [results] = await db.query('SELECT * FROM pizzas WHERE deal_type = ?', [dealType]);
    res.json(results);
  } catch (err) {
    console.error('Fetch pizzas error:', err);
    res.status(500).json({ error: 'Database error' });
  }
});
// orders route file
router.post('/orders', async (req, res) => {
  console.log('Incoming order data:', req.body);

  const { user_id, pizza_id, quantity, address, total_price, order_date, contact } = req.body;

  try {
    // Use array destructuring to handle result (optional)
    const mysqlDate = new Date(order_date).toISOString().slice(0, 19).replace('T', ' ');
    const [result] = await db.query(
      `INSERT INTO orders (user_id, pizza_id, quantity, address, total_price, order_date, contact)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [user_id, pizza_id, quantity, address, total_price, mysqlDate , contact]
    );

    res.status(201).json({ message: 'Order placed successfully', orderId: result.insertId });
  } catch (error) {
    console.error('DB error:', error);
    res.status(500).json({ error: 'Failed to place order' });
  }
});

// Route: Get User Orders
router.get('/orders/:user_id', async (req, res) => {
  const { user_id } = req.params;
  try {
    const [orders] = await db.query(`
      SELECT o.*, p.name AS itemName, p.image_url
      FROM orders o
      JOIN pizzas p ON o.pizza_id = p.id
      WHERE o.user_id = ?`, [user_id]);
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch user orders' });
  }
});


// Route: Get All Orders (Admin)
router.get('/admin/orders', async (req, res) => {
  try {
    const [orders] = await db.query(`
SELECT o.*, p.name AS itemName, p.image_url, u.user_name AS userName, u.contact
FROM orders o
JOIN pizzas p ON o.pizza_id = p.id
JOIN users u ON o.user_id = u.id
ORDER BY o.order_date DESC

    `);
    res.json(orders);
    console.log(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

router.put('/admin/orders/:order_id', async (req, res) => {
  const { request_status, order_status, estimated_mins } = req.body;
  const { order_id } = req.params;

  try {
    const [result] = await db.query(
      `UPDATE orders 
       SET request_status = ?, 
           order_status = ?, 
           estimated_mins = ? 
       WHERE order_id = ?`,
      [request_status, order_status, estimated_mins || null, order_id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(200).json({ message: 'Order updated successfully' });
  } catch (error) {
    console.error('Failed to update order:', error);
    res.status(500).json({ message: 'Error updating order' });
  }
});
// DELETE specific order by ID
router.delete('/orders/:orderId', async (req, res) => {
  const { orderId } = req.params;
  try {
    const [result] = await db.execute('DELETE FROM orders WHERE order_id = ?', [orderId]);
    if (result.affectedRows > 0) {
      res.status(200).json({ message: 'Order deleted successfully.' });
    } else {
      res.status(404).json({ message: 'Order not found.' });
    }
  } catch (error) {
    console.error('Error deleting order:', error);
    res.status(500).json({ message: 'Server error.' });
  }
});

// routes/favorites.js
router.post('/favorites/toggle', async (req, res) => {
  const { userId, pizzaId } = req.body;
  try {
    // Check if favorite already exists
    const [rows] = await db.query('SELECT * FROM favorites WHERE user_id = ? AND pizza_id = ?', [userId, pizzaId]);

    if (rows.length > 0) {
      // If it exists, remove it
      await db.query('DELETE FROM favorites WHERE user_id = ? AND pizza_id = ?', [userId, pizzaId]);
    } else {
      // Otherwise, add it
      await db.query('INSERT INTO favorites (user_id, pizza_id) VALUES (?, ?)', [userId, pizzaId]);
    }

    // Return updated favorites list
    const [updatedFavorites] = await db.query('SELECT * FROM favorites WHERE user_id = ?', [userId]);
    res.status(200).json(updatedFavorites);
  } catch (err) {
    console.error("Toggle favorite error:", err);
    res.status(500).json({ error: 'Failed to toggle favorite' });
  }
});

router.get('/favorites/:userId', async (req, res) => {
  const { userId } = req.params;
  try {
    const [favorites] = await db.query(`
      SELECT f.id AS favId, p.*
      FROM favorites f
      JOIN pizzas p ON f.pizza_id = p.id
      WHERE f.user_id = ?
    `, [userId]);
    res.json(favorites);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch favorites' });
  }
});
// PUT route to update user's profile
router.put('/edit-profile/:userId', async (req, res) => {
  const { userId } = req.params;
  const { user_name, contact } = req.body;

  try {
    const [result] = await db.execute(
      'UPDATE users SET user_name = ?, contact = ? WHERE id = ?',
      [user_name, contact, userId]
    );

    if (result.affectedRows > 0) {
      res.status(200).json({ message: 'Profile updated successfully' });
    } else {
      res.status(404).json({ message: 'User not found or nothing changed' });
    }
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ message: 'Server error' });
  }
});
router.post('/feedback', async (req, res) => {
  const { user_name, email, description } = req.body;

  if (!user_name || !email || !description) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const [result] = await db.execute(
      'INSERT INTO feedbacks (user_name, email, description) VALUES (?, ?, ?)',
      [user_name, email, description]
    );
    res.status(201).json({ message: 'Feedback submitted successfully!' });
  } catch (error) {
    console.error('DB Error:', error);
    res.status(500).json({ message: 'Failed to submit feedback.' });
  }
});
router.get('/feedbacks', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM feedbacks ORDER BY created_at DESC');
    res.status(200).json(rows); // includes username, email, description
  } catch (error) {
    console.error('DB Error:', error);
    res.status(500).json({ message: 'Failed to retrieve feedbacks.' });
  }
});
router.delete('/feedbacks/:id', (req, res) => {
  const feedbackId = req.params.id;

  const query = 'DELETE FROM feedbacks WHERE id = ?';
  db.query(query, [feedbackId], (err, result) => {
    if (err) {
      console.error("Error deleting feedback:", err);
      return res.status(500).json({ message: "Failed to delete feedback" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Feedback not found" });
    }

    res.status(200).json({ message: "Feedback deleted successfully" });
  });
});

module.exports = router;
