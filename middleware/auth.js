const passport = require('passport');

exports.requireAuth = (req, res, next) => {
    if (!req.isAuthenticated()) {
        return res.redirect('/login');
    }
    next();
};

exports.requireMember = (req, res, next) => {
    if (!req.isAuthenticated() || !req.user.isMember) {
        res.flash('error', 'You must be a member to access this page');
        return res.redirect('/');
    }
    next();
};

exports.requireAdmin = (req, res, next) => {
    if (!req.isAuthenticated() || !req.user.isAdmin) {
        res.flash('error', 'You must be an admin to access this page');
        return res.redirect('/');
    }
    next();
}