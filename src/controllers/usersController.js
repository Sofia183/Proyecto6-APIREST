const User = require('../models/User');
const Game = require('../models/Game');

// CRUD
exports.create = async (req, res) => {
  try { const u = await User.create(req.body); res.status(201).json(u); }
  catch (e) { res.status(400).json({ error: e.message }); }
};

exports.list = async (_req, res) => {
  const users = await User.find().populate('favorites');
  res.json(users);
};

exports.get = async (req, res) => {
  const u = await User.findById(req.params.id).populate('favorites');
  if (!u) return res.status(404).json({ error: 'User not found' });
  res.json(u);
};

// No pisar el array favorites en updates generales
exports.update = async (req, res) => {
  try {
    const { favorites, ...rest } = req.body;
    const u = await User.findByIdAndUpdate(req.params.id, rest, { new:true, runValidators:true });
    if (!u) return res.status(404).json({ error: 'User not found' });
    res.json(u);
  } catch (e) { res.status(400).json({ error: e.message }); }
};

exports.remove = async (req, res) => {
  const del = await User.findByIdAndDelete(req.params.id);
  if (!del) return res.status(404).json({ error: 'User not found' });
  res.json({ message: 'User deleted' });
};

// Relación favoritos
exports.addFavorite = async (req, res) => {
  const { id, gameId } = req.params;
  const game = await Game.findById(gameId);
  if (!game) return res.status(404).json({ error: 'Game not found' });

  const u = await User.findByIdAndUpdate(
    id,
    { $addToSet: { favorites: gameId } }, // evita duplicados
    { new: true }
  ).populate('favorites');
  if (!u) return res.status(404).json({ error: 'User not found' });
  res.json(u);
};

exports.removeFavorite = async (req, res) => {
  const { id, gameId } = req.params;
  const u = await User.findByIdAndUpdate(
    id,
    { $pull: { favorites: gameId } },
    { new: true }
  ).populate('favorites');
  if (!u) return res.status(404).json({ error: 'User not found' });
  res.json(u);
};
