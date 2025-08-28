const { Message, User } = require('../models');
const { body, validationResult } = require('express-validator');

// Validation middleware
exports.messageValidation = [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('content').trim().notEmpty().withMessage('Content is required')
];

// Get all messages
exports.getMessages = async (req, res) => {
    try {
        console.log('Fetching messages...');
        
        // First, let's try without include to see if basic query works
        const messages = await Message.findAll({
            include: [{
                model: User,
                as: 'User',
                attributes: ['id', 'firstName', 'lastName', 'email']
            }],
            order: [['createdAt', 'DESC']]
        });
        
        console.log('Messages fetched:', messages.length);
        console.log('First message User:', messages[0]?.User);
        
        res.render('messages/index', { messages });
    } catch (error) {
        console.error('Error fetching messages:', error);
        
        // Fallback: try without include
        try {
            const messages = await Message.findAll({
                order: [['createdAt', 'DESC']]
            });
            console.log('Fallback: Messages without User association:', messages.length);
            res.render('messages/index', { messages });
        } catch (fallbackError) {
            console.error('Fallback error:', fallbackError);
            res.status(500).json({ message: 'Error fetching messages' });
        }
    }
};

// Create new message
exports.createMessage = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    
    try {
        const { title, content } = req.body;
        const message = await Message.create({
            title,
            content,
            userId: req.user.id
        });
        res.redirect('/messages');
    } catch (error) {
        console.error('Error creating message:', error);
        res.status(500).json({ message: 'Error creating message' });
    }
};

// Delete message
exports.deleteMessage = async (req, res) => {
    try {
        const { id } = req.params;
        const message = await Message.findByPk(id);
        
        if (!message) {
            return res.status(404).json({ message: 'Message not found' });
        }
        
        if (message.userId !== req.user.id && !req.user.isAdmin) {
            return res.status(403).json({ message: 'You are not authorized to delete this message' });
        }
        
        await message.destroy();
        res.redirect('/messages');
    } catch (error) {
        console.error('Error deleting message:', error);
        res.status(500).json({ message: 'Error deleting message' });
    }
};
