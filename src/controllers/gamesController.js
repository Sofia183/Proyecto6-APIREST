const Game = require('../models/Game');

exports.create = async (req, res) => {
  try { const g = await Game.create(req.body); res.status(201).json(g); }
  catch (e) { res.status(400).json({ error: e.message }); }
};

exports.list = async (_req, res) => {
  const games = await Game.find();
  res.json(games);
};

exports.get = async (req, res) => {
  const g = await Game.findById(req.params.id);
  if (!g) return res.status(404).json({ error: 'Game not found' });
  res.json(g);
};

exports.update = async (req, res) => {
  try {
    const g = await Game.findByIdAndUpdate(req.params.id, req.body, { new:true, runValidators:true });
    if (!g) return res.status(404).json({ error: 'Game not found' });
    res.json(g);
  } catch (e) { res.status(400).json({ error: e.message }); }
};

exports.remove = async (req, res) => {
  const del = await Game.findByIdAndDelete(req.params.id);
  if (!del) return res.status(404).json({ error: 'Game not found' });
  res.json({ message: 'Game deleted' });
};
