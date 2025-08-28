const express = require('express');
const router = express.Router();
const { requireAuth, requireAdmin } = require('../middleware/auth');
const { createMessage, messageValidation, deleteMessage } = require('../controllers/messageController');

// New message form
router.get('/new', requireAuth, (req, res) => {
    res.render('messages/new', { title: 'New Message' });
});

// Create new message
router.post('/new', requireAuth, messageValidation, createMessage);

// Delete message
router.post('/:id/delete', requireAuth, requireAdmin, deleteMessage);

module.exports = router;