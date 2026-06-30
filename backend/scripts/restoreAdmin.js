// restoreAdmin.js - Re-inserts the default admin account into the admins collection
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Admin = require('../models/Admin');

dotenv.config({ path: path.join(__dirname, '../.env') });

const restoreAdmin = async () => {
  try {
    const connUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/sip-serve';
    await mongoose.connect(connUri);
    
    // Clear existing admins
    await Admin.deleteMany({});
    
    // Create default administrator
    await Admin.create({
      name: 'Cafe Administrator',
      email: 'admin@sipserve.com',
      password: 'admin123',
      role: 'Admin'
    });
    
    console.log('Default Admin Account Restored (Email: admin@sipserve.com, Pass: admin123)');
    process.exit(0);
  } catch (error) {
    console.error('Error restoring default admin:', error.message);
    process.exit(1);
  }
};

restoreAdmin();
