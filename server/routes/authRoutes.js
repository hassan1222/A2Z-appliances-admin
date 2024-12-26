const express = require('express');
const { signup, login, dashboard, updateUser} = require('../controllers/authController');
const { authenticate } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.patch('/update', authenticate, updateUser);
router.get('/dashboard', authenticate, dashboard);

module.exports = router;
