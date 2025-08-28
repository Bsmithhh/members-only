const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const passport = require('passport');
const { User } = require('../models');

// Validation middleware
exports.signupValidation = [ 
    body('firstName').trim().notEmpty().withMessage('First name is required'),
    body('lastName').trim().notEmpty().withMessage('Last name is required'),
    body('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Invalid email address'),
    body('password').trim().notEmpty().withMessage('Password is required').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
    body('confirmPassword').trim().notEmpty().withMessage('Confirm password is required').custom((value, { req }) => value === req.body.password).withMessage('Passwords do not match')
];

exports.loginValidation = [
    body('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Invalid email address'),
    body('password').trim().notEmpty().withMessage('Password is required')
];

// Signup controller
exports.signup = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    
    try {
        const { email, password, firstName, lastName } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const user = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword
        });
        
        res.json({ message: 'User created successfully' });
        res.redirect('/login');
    } catch (error) {
        console.error('Signup error:', error);
        
        // Handle duplicate email error
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({ 
                message: 'Email already exists. Please use a different email or try logging in.' 
            });
        }
        
        res.status(500).json({ message: 'Error creating user' });
    }
};

// Login controller
exports.login = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            return next(err);
        }
        if (!user) {
            return res.status(401).json({ message: info?.message || 'Invalid credentials' });
        }
        req.logIn(user, (err) => {
            if (err) {
                return next(err);
            }
            res.redirect('/');
        });
    })(req, res, next);
};

// Logout controller
exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        res.redirect('/');
    });
};

// Join club controller
exports.joinClub = async (req, res) => {
    const { secretCode } = req.body;
    const CLUB_SECRET_CODE = process.env.CLUB_SECRET_CODE;
    
    if (secretCode === CLUB_SECRET_CODE) {
        req.user.isMember = true;
        await req.user.save();
        res.redirect('/');
    } else {
        req.flash('error', 'Invalid secret code');
        res.redirect('/join-club');
    }
};
