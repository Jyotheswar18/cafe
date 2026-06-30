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
        name: 'Classic Espresso',
        description: 'Rich, intense, and full-bodied espresso shot brewed from premium dark roast beans.',
        category: 'Coffee',
        price: 3.50,
        imageUrl: 'https://images.unsplash.com/photo-1510707577719-0d15830055ba?q=80&w=400',
        isAvailable: true
      },
      {
        name: 'Caramel Macchiato',
        description: 'Freshly steamed milk with vanilla-flavored syrup, marked with espresso and drizzled with caramel.',
        category: 'Coffee',
        price: 4.80,
        imageUrl: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=400',
        isAvailable: true
      },
      {
        name: 'Masala Chai Latte',
        description: 'Black tea infused with cardamom, cinnamon, cloves, ginger, and steamed milk.',
        category: 'Tea',
        price: 3.90,
        imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=400',
        isAvailable: true
      },
      {
        name: 'Iced Matcha Latte',
        description: 'Pure Japanese Uji matcha green tea whisked with cold milk and ice.',
        category: 'Tea',
        price: 4.50,
        imageUrl: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=400',
        isAvailable: true
      },
      {
        name: 'Classic Margherita Pizza',
        description: 'Stone-baked thin crust pizza topped with fresh tomato sauce, mozzarella, and fresh basil leaves.',
        category: 'Pizza',
        price: 12.00,
        imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400',
        isAvailable: true
      },
      {
        name: 'Double Cheese Cheeseburger',
        description: 'Juicy grilled beef patty with two slices of cheddar, pickles, onions, and house burger sauce.',
        category: 'Burger',
        price: 9.50,
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400',
        isAvailable: true
      },
      {
        name: 'Club Sandwich',
        description: 'Triple-decker toasted bread with grilled chicken breast, smoked bacon, egg, lettuce, and mayonnaise.',
        category: 'Sandwich',
        price: 7.90,
        imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=400',
        isAvailable: true
      },
      {
        name: 'Fudge Chocolate Brownie',
        description: 'Warm, gooey chocolate brownie loaded with chocolate chunks, served with chocolate syrup drizzle.',
        category: 'Desserts',
        price: 4.90,
        imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=400',
        isAvailable: true
      }
    ];

    const seededItems = await MenuItem.insertMany(items);
    console.log(`Seeded ${seededItems.length} menu items.`);

    // 3. Create Initial Inventory Records linked to Menu Items
    console.log('Seeding Inventory stocks...');
    const inventoryItems = [
      {
        menuItemId: seededItems[0]._id, // Espresso
        ingredientName: 'Premium Espresso Coffee Beans',
        stockLevel: 50.0,
        unit: 'kg',
        reorderLevel: 10.0
      },
      {
        menuItemId: seededItems[1]._id, // Caramel Macchiato
        ingredientName: 'Caramel Drizzle Bottles',
        stockLevel: 12,
        unit: 'units',
        reorderLevel: 3
      },
      {
        menuItemId: seededItems[4]._id, // Pizza
        ingredientName: 'Mozzarella Shredded Cheese',
        stockLevel: 45.0,
        unit: 'kg',
        reorderLevel: 8.0
      },
      {
        menuItemId: seededItems[5]._id, // Burger
        ingredientName: 'Gourmet Beef Burger Patties',
        stockLevel: 6, // Low stock on purpose to trigger dashboard alerts!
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
