const express = require('express');
const router = express.Router();
const { getMessages } = require('../controllers/messageController');
const { requireAuth } = require('../middleware/auth');
const { joinClub } = require('../controllers/authController');

// Home route
router.get('/', (req, res) => {
    res.render('index', { title: 'Home' });
});

// Messages route
router.get('/messages', requireAuth, getMessages);

// Join club routes
router.get('/join-club', requireAuth, (req, res) => {
    res.render('join-club');
});

router.post('/join-club', requireAuth, joinClub);

module.exports = router;