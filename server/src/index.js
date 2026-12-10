require('dotenv').config();

const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`[Index] Serveur démarré sur le port ${PORT}`);
  console.log(`[Index] Mode: ${process.env.NODE_ENV || 'development'}`);
  console.log(`[Index] API: http://localhost:${PORT}`);
});