const router = require('express').Router();
const C = require('../controllers/usersController');

router.post('/', C.create);
router.get('/', C.list);
router.get('/:id', C.get);
router.put('/:id', C.update);
router.delete('/:id', C.remove);

// relación
router.post('/:id/favorites/:gameId', C.addFavorite);
router.delete('/:id/favorites/:gameId', C.removeFavorite);

module.exports = router;
