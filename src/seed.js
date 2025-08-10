require('dotenv').config();
const mongoose = require('mongoose');
const Game = require('./models/Game');
const User = require('./models/User');

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Game.deleteMany({});
    await User.deleteMany({});

    const games = await Game.insertMany([
      { title: 'Tres en Raya', genre: 'Puzzle', difficulty: 'facil' },
      { title: 'Piedra, Papel o Tijera', genre: 'Casual', difficulty: 'facil' },
      { title: 'Memoria', genre: 'Puzzle', difficulty: 'medio' }
    ]);

    await User.create({
      name: 'Sofía',
      email: 'sofia@example.com',
      favorites: [games[0]._id, games[2]._id]
    });

    console.log('🌱 Seed OK');
  } catch (e) {
    console.error(e);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
})();
