const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const highlights = require('../controllers/highlightController');

router.post('/', auth, highlights.createHighlight);
router.get('/', auth, highlights.getAllHighlights);
router.get('/:articleId', auth, highlights.getHighlightsForArticle);

module.exports = router;
