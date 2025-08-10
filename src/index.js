require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const gamesRoutes = require('./routes/games');
const usersRoutes = require('./routes/users');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => { console.error('❌ Error MongoDB:', err.message); process.exit(1); });

app.get('/', (_req, res) => res.send('API funcionando ✅'));

app.use('/api/games', gamesRoutes);
app.use('/api/users', usersRoutes);

app.use((req, res) => res.status(404).json({ error: 'Not found' }));

app.listen(port, () => console.log(`🚀 Servidor en http://localhost:${port}`));
