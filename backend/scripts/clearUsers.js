// clearUsers.js - Wipes all customer and admin documents from database collections
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../.env') });

const clearDatabaseUsers = async () => {
  try {
    const connUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/sip-serve';
    console.log(`Connecting to: ${connUri.split('@').pop()}`);
    
    await mongoose.connect(connUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('Connected. Starting deletion...');
    
    const customerResult = await mongoose.connection.db.collection('customers').deleteMany({});
    console.log(`Successfully deleted ${customerResult.deletedCount} customers.`);

    const adminResult = await mongoose.connection.db.collection('admins').deleteMany({});
    console.log(`Successfully deleted ${adminResult.deletedCount} admins.`);

    console.log('Database users cleared successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error clearing database users:', error.message);
    process.exit(1);
  }
};

clearDatabaseUsers();
