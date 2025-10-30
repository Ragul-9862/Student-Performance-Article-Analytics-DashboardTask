const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/roles');
const categoryController = require('../controllers/categoryController');

// Teachers can add categories
router.post('/', auth, role(['teacher']), categoryController.createCategory);

// Both roles can view categories
router.get('/', auth, categoryController.listCategories);

module.exports = router;
