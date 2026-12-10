const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middlewares globaux
app.use(cors());
app.use(express.json());

// Route de test
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API User Management',
    version: '1.0.0',
  });
});

// Routes API
app.use('/api', routes);

// Route 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route non trouvée: ${req.method} ${req.originalUrl}`,
  });
});

// Gestion des erreurs 
app.use(errorHandler);

module.exports = app;