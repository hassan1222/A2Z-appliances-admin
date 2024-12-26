const express = require('express');
const app = express();

// Middleware
app.use(express.json()); // Parse JSON requests

// Routes
app.get('/', (req, res) => {
  res.send('Entry Point');
});

module.exports = app;