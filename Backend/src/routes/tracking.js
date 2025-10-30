const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const trackingController = require('../controllers/trackingController');

router.post('/', auth, trackingController.track);

module.exports = router;
