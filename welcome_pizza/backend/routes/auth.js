const express = require('express');
const router = express.Router();
const db = require('../config/db');
const bcrypt = require('bcryptjs');

router.post('/signup', async (req, res) => {
  const { email_address, user_name, contact, password } = req.body;

  try {
    const [results] = await db.query('SELECT * FROM users WHERE email = ?', [email_address]);

    if (results.length > 0) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await db.query(
      'INSERT INTO users (email, user_name, contact, password) VALUES (?, ?, ?, ?)',
      [email_address, user_name, contact, hashedPassword]
    );

    res.status(201).json({ message: 'User registered successfully!' });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ message: 'Signup failed', error: err });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  const { user_name, password } = req.body;

  try {
    const [result] = await db.query('SELECT id, user_name, contact, email, password FROM users WHERE user_name = ?', [user_name]);

    if (result.length === 0) {
      return res.status(401).json({ message: 'User not found' });
    }

    const user = result[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    res.status(200).json({
      message: 'Login successful',
      user: {
        id: user.id,
        user_name: user.user_name,
        contact: user.contact,
        email: user.email
        
        // contact, address if you decide to include them later
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Login failed', error: err });
  }
});
// 2. CHANGE PASSWORD
router.post('/newpassword', async (req, res) => {
  const { user_name, email_address, password } = req.body;

  try {
    // Optional: hash the password before saving (recommended)
    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      'UPDATE users SET password = ? WHERE user_name = ? AND email = ?',
      [hashedPassword, user_name, email_address]
    );

    if (result.affectedRows === 0) {
      return res.status(400).json({ message: 'Password update failed' });
    }

    res.status(200).json({ message: 'Password updated successfully' });
  } catch (error) {
    console.error('Error updating password:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
