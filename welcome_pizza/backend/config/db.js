const mysql = require('mysql2/promise');
require('dotenv').config();

// Use createPool for better performance and scalability
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Optional: Test the connection once
(async () => {
  try {
    const connection = await db.getConnection();
    console.log('Connected to MySQL database!');
    connection.release(); // release to pool
  } catch (err) {
    console.error('MySQL connection failed:', err.message);
  }
})();

module.exports = db;

