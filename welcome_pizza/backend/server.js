const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth'); 
const pizzas = require('./routes/pizzas');
const app = express();
require('dotenv').config();
// const allowedOrigins = [
//   'http://localhost:5173', 
//   'https://pizzawelcome.netlify.app', 
//   'https://fd49-2404-3100-1827-1298-1da2-e2d-11a0-1357.ngrok-free.app',
// ];

// app.use(cors({
//   origin: (origin, callback) => {
//     if (!origin || allowedOrigins.includes(origin)) {
//       callback(null, true);
//     } else {
//       callback(new Error('Not allowed by CORS'));
//     }
//   },
//   methods: 'GET,POST,DELETE',
//   allowedHeaders: 'Content-Type',
// }));

app.use(cors());
app.use(express.json());

app.use('/api', authRoutes); 
app.use('/api', pizzas);
app.use("/api", (req, res) => {
  res.status(404).json({ error: "API route not found" });
});

app.listen(80 , () => {
  console.log('Server running on port 80');
});
