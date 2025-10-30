const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/roles');
const articleController = require('../controllers/articleController');
const upload = require('../middleware/upload');

// ✅ List categories
router.get('/categories/list', auth, articleController.getCategories);

// ✅ Common routes
router.get('/', auth, articleController.listArticles);
router.get('/:id', auth, articleController.getArticle);

// ✅ Teacher-only create & update (with image upload)
router.post('/', auth, role(['teacher']), upload.any(), articleController.createArticle);
router.put('/:id', auth, role(['teacher', 'admin']), upload.any(), articleController.updateArticle);

// ✅ Allow admin & teacher to delete
router.delete('/:id', auth, role(['teacher', 'admin']), articleController.deleteArticle);

module.exports = router;
