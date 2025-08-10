const mongoose = require('mongoose');

const GameSchema = new mongoose.Schema({
  title:      { type: String, required: true, trim: true },
  genre:      { type: String, required: true, trim: true },
  difficulty: { type: String, enum: ['facil', 'medio', 'dificil'], default: 'facil' }
}, { timestamps: true });

module.exports = mongoose.model('Game', GameSchema);
