// authMiddleware.js - Secure routes using JWT validation and role validation
const jwt = require('jsonwebtoken');
const Customer = require('../models/Customer');
const Admin = require('../models/Admin');

// Verify standard customer access token
const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'super_secret_sip_serve_token_key_123!');
      
      // Look up in both Customer and Admin since Admins can do Customer-level queries
      let user = await Customer.findById(decoded.id).select('-password');
      if (!user) {
        user = await Admin.findById(decoded.id).select('-password');
      }
      
      if (!user) {
        return res.status(401).json({ success: false, message: 'Not authorized, user profile not found' });
      }

      req.user = user;
      next();
    } catch (error) {
      console.error('JWT Token validation failure:', error.message);
      return res.status(401).json({ success: false, message: 'Not authorized, token validation failed' });
    }
  } else {
    return res.status(401).json({ success: false, message: 'Not authorized, token missing' });
  }
};

// Verify Admin privileges
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'Admin') {
    next();
  } else {
    return res.status(403).json({ success: false, message: 'Forbidden, administrator permissions required' });
  }
};

module.exports = { protect, adminOnly };
