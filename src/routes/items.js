const express = require('express');
const {
  getAllItems,
  getItemById,
  createItem,
  deleteItem,
} = require('../controllers/itemsController');

const router = express.Router();

router.get('/', getAllItems);
router.get('/:id', getItemById);
router.post('/', createItem);
router.delete('/:id', deleteItem);

module.exports = router;
