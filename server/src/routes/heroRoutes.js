const express = require('express');
const router = express.Router();
const { getHero, createHero, deleteHero, updateHero } = require('../controllers/heroController');

router.get('/', getHero);
router.post('/', createHero);
router.put('/:id', updateHero);
router.delete('/:id', deleteHero);

module.exports = router;
