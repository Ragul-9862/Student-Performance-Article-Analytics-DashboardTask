const express = require('express');
const { check } = require('express-validator');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/register', [
  check('name').notEmpty(),
  check('email').isEmail(),
  check('password').isLength({ min: 6 }),
  check('role').isIn(['teacher','student'])
], authController.register);

router.post('/login', authController.login);

module.exports = router;
