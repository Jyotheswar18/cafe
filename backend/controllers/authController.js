// authController.js - Handles registration, logins, and profiles
const Customer = require('../models/Customer');
const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');

// Generate JWT token helper
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'super_secret_sip_serve_token_key_123!', {
    expiresIn: process.env.JWT_EXPIRE || '30d'
  });
};

// Register Customer
exports.register = async (req, res, next) => {
  try {
    const { name, email, password, phone, address } = req.body;

    const exists = await Customer.findOne({ email });
    if (exists) {
      return res.status(400).json({ success: false, message: 'Email address already registered' });
    }

    const customer = await Customer.create({ name, email, password, phone, address });
    
    res.status(201).json({
      success: true,
      token: generateToken(customer._id),
      user: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
        loyaltyPoints: customer.loyaltyPoints,
        role: 'Customer'
      }
    });
  } catch (error) {
    next(error);
  }
};

// Login (Both Customer and Admin)
exports.login = async (req, res, next) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    if (role === 'Admin') {
      const admin = await Admin.findOne({ email });
      if (!admin || !(await admin.matchPassword(password))) {
        return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
      }
      return res.json({
        success: true,
        token: generateToken(admin._id),
        user: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
          role: 'Admin'
        }
      });
    } else {
      const customer = await Customer.findOne({ email });
      if (!customer || !(await customer.matchPassword(password))) {
        return res.status(401).json({ success: false, message: 'Invalid customer credentials' });
      }
      return res.json({
        success: true,
        token: generateToken(customer._id),
        user: {
          id: customer._id,
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          address: customer.address,
          loyaltyPoints: customer.loyaltyPoints,
          role: 'Customer'
        }
      });
    }
  } catch (error) {
    next(error);
  }
};

// Get User Profile
exports.getProfile = async (req, res, next) => {
  try {
    res.json({
      success: true,
      user: req.user
    });
  } catch (error) {
    next(error);
  }
};

// Update User Profile
exports.updateProfile = async (req, res, next) => {
  try {
    const { name, phone, address, favorites } = req.body;
    
    let updatedUser;
    if (req.user.role === 'Admin') {
      updatedUser = await Admin.findByIdAndUpdate(req.user._id, { name }, { new: true, runValidators: true }).select('-password');
    } else {
      updatedUser = await Customer.findByIdAndUpdate(
        req.user._id,
        { name, phone, address, favorites },
        { new: true, runValidators: true }
      ).select('-password');
    }

    res.json({
      success: true,
      user: updatedUser
    });
  } catch (error) {
    next(error);
  }
};
