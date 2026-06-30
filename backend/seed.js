// seed.js - Seeds the MongoDB database with initial menu items, admin, and stock items
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

// Load Models
const Customer = require('./models/Customer');
const Admin = require('./models/Admin');
const MenuItem = require('./models/MenuItem');
const Inventory = require('./models/Inventory');
const Offer = require('./models/Offer');

dotenv.config();

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/sip-serve';

const seedData = async () => {
  try {
    console.log('Connecting to database for seeding...');
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB.');

    // Clear existing records
    await Admin.deleteMany({});
    await MenuItem.deleteMany({});
    await Inventory.deleteMany({});
    await Offer.deleteMany({});
    console.log('Cleared existing Admin, MenuItem, Inventory, and Offer collections.');

    // 1. Create Default Administrator
    console.log('Seeding Admin account...');
    const admin = await Admin.create({
      name: 'Cafe Administrator',
      email: 'admin@sipserve.com',
      password: 'admin123', // Will be hashed by pre-save hook
      role: 'Admin'
    });
    console.log('Default Admin Account Created (Email: admin@sipserve.com, Pass: admin123)');

    // 2. Create Initial Menu Items
    console.log('Seeding Menu items...');
    const items = [
      {
        _id: '66810c9c7f1a0e001f3e098c',
        name: 'Vanilla Bean Latte',
        description: 'Smooth espresso blended with organic vanilla syrup and steamed milk.',
        category: 'Coffee',
        price: 5.50,
        imageUrl: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=400',
        isAvailable: true
      },
      {
        _id: '66810c9c7f1a0e001f3e098d',
        name: 'Nitro Cold Brew',
        description: 'Our signature cold brew infused with nitrogen for a velvety texture.',
        category: 'Cold Beverages',
        price: 4.95,
        imageUrl: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=400',
        isAvailable: true
      },
      {
        _id: '66810c9c7f1a0e001f3e098e',
        name: 'Salted Caramel Croissant',
        description: 'Flaky, buttery pastry filled with salted caramel drizzle.',
        category: 'Desserts',
        price: 4.25,
        imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=400',
        isAvailable: true
      },
      {
        _id: '66810c9c7f1a0e001f3e098f',
        name: 'Matcha Green Tea Latte',
        description: 'Ceremonial grade matcha whisked with warm milk.',
        category: 'Tea',
        price: 5.75,
        imageUrl: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=400',
        isAvailable: true
      },
      {
        _id: '66810c9c7f1a0e001f3e0990',
        name: 'Ethiopian Single Origin',
        description: 'Pour-over with notes of jasmine, peach, and bergamot.',
        category: 'Coffee',
        price: 6.00,
        imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=400',
        isAvailable: true
      },
      {
        _id: '66810c9c7f1a0e001f3e0991',
        name: 'Double Chocolate Muffin',
        description: 'Decadent dark chocolate muffin with chocolate chunks.',
        category: 'Desserts',
        price: 3.50,
        imageUrl: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?q=80&w=400',
        isAvailable: false // Sold out in mockup
      }
    ];

    const seededItems = await MenuItem.insertMany(items);
    console.log(`Seeded ${seededItems.length} menu items.`);

    // 3. Create Initial Inventory Records linked to Menu Items
    console.log('Seeding Inventory stocks...');
    const inventoryItems = [
      {
        menuItemId: seededItems[0]._id, // Vanilla Bean Latte
        ingredientName: 'Premium Espresso Coffee Beans',
        stockLevel: 50.0,
        unit: 'kg',
        reorderLevel: 10.0
      },
      {
        menuItemId: seededItems[1]._id, // Nitro Cold Brew
        ingredientName: 'Nitro Kegs',
        stockLevel: 12,
        unit: 'units',
        reorderLevel: 3
      },
      {
        menuItemId: seededItems[2]._id, // Croissant
        ingredientName: 'Salted Caramel Croissants Stock',
        stockLevel: 45.0,
        unit: 'units',
        reorderLevel: 8.0
      },
      {
        menuItemId: seededItems[5]._id, // Double Chocolate Muffin
        ingredientName: 'Double Chocolate Muffin Stock',
        stockLevel: 0, // Low/Zero stock to reflect sold out status
        unit: 'units',
        reorderLevel: 10
      },
      {
        ingredientName: 'Fresh Whole Milk Dairy',
        stockLevel: 80.0,
        unit: 'liters',
        reorderLevel: 15.0
      }
    ];

    await Inventory.insertMany(inventoryItems);
    console.log('Seeded inventory items with low-stock test cases.');

    // 4. Create Initial Promo Coupon Offer
    console.log('Seeding promo coupons...');
    await Offer.create({
      code: 'SUMMER20',
      type: 'Percentage',
      value: 20,
      expiryDate: new Date('2027-12-31'),
      active: true
    });
    console.log('Seeded discount coupon: SUMMER20 (20% Off)');

    console.log('Seeding completed successfully!');
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seeding process error:', error);
    process.exit(1);
  }
};

seedData();
