const express = require('express');
const healthRoutes = require('./routes/health');
const itemsRoutes = require('./routes/items');

const app = express();

app.use(express.json());

app.use('/health', healthRoutes);
app.use('/items', itemsRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

app.use((err, req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

module.exports = app;
