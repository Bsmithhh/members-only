const express = require('express');
const router = express.Router();
const passport = require('passport');
const { signupValidation, signup, loginValidation, login, logout } = require('../controllers/authController');

// Signup routes
router.get('/register', (req, res) => {
    res.render('auth/register', { title: 'Register' });
});

router.post('/register', signupValidation, signup);

// Login routes
router.get('/login', (req, res) => {
    res.render('auth/login', { title: 'Login' });
});

router.post('/login', loginValidation, login);

// Logout route
router.get('/logout', logout);

module.exports = router;