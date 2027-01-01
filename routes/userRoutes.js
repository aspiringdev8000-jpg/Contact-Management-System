const express = require('express');
const { registerUser, loginUser, getUserProfile } = require('../controllers/userController');
const validateToken = require('../middleware/validateTokenHandler');

const router = express.Router();

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
router.post('/register', registerUser);

// @desc    Authenticate a user and get token
// @route   POST /api/users/login
// @access  Public
router.post('/login', loginUser);

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
router.get('/profile', validateToken, getUserProfile);

module.exports = router;