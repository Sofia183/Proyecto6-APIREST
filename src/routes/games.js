const router = require('express').Router();
const C = require('../controllers/gamesController');

router.post('/', C.create);
router.get('/', C.list);
router.get('/:id', C.get);
router.put('/:id', C.update);
router.delete('/:id', C.remove);

module.exports = router;
