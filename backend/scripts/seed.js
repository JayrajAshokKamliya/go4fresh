require('dotenv').config();
const mongoose = require('mongoose');

const Product = require('../models/Product');
const Order = require('../models/Order');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/go4fresh';

console.log('Connecting to MongoDB at:', MONGODB_URI);

const products = [
  {
    name: 'Premium Potatoes',
    category: 'vegetable',
    regularPrice: 25,
    bulkPrice: 17,
    unit: 'kg',
    minBulkQuantity: 100,
    description: 'Grade A potatoes, perfect for restaurants and hotels. High starch content, ideal for frying and baking.',
    imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300',
    inStock: true,
  },
  {
    name: 'Red Onions',
    category: 'vegetable',
    regularPrice: 20,
    bulkPrice: 15,
    unit: 'kg',
    minBulkQuantity: 100,
    description: 'Fresh red onions with perfect pungency. Great for salads, cooking, and food processing.',
    imageUrl: 'https://images.unsplash.com/photo-1508747703728-7197c0f69a1e?w=300',
    inStock: true,
  },
  {
    name: 'Roma Tomatoes',
    category: 'vegetable',
    regularPrice: 50,
    bulkPrice: 35,
    unit: 'kg',
    minBulkQuantity: 100,
    description: 'Juicy roma tomatoes, perfect for sauces and daily cooking needs of large kitchens.',
    imageUrl: 'https://images.unsplash.com/photo-1546470427-1c8f9a6b9d9f?w=300',
    inStock: true,
  },
  {
    name: 'Organic Carrots',
    category: 'vegetable',
    regularPrice: 60,
    bulkPrice: 45,
    unit: 'kg',
    minBulkQuantity: 100,
    description: 'Sweet and crunchy organic carrots. Perfect for salads, cooking, and juicing.',
    imageUrl: 'https://images.unsplash.com/photo-1447175008436-054170c2e979?w=300',
    inStock: true,
  },
  {
    name: 'Fresh Broccoli',
    category: 'vegetable',
    regularPrice: 150,
    bulkPrice: 110,
    unit: 'kg',
    minBulkQuantity: 100,
    description: 'Green, fresh broccoli heads. Rich in nutrients, perfect for fine dining.',
    imageUrl: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=300',
    inStock: true,
  },
  {
    name: 'Bell Peppers (Mix)',
    category: 'vegetable',
    regularPrice: 250,
    bulkPrice: 200,
    unit: 'kg',
    minBulkQuantity: 100,
    description: 'Assorted bell peppers - red, yellow, and green. Perfect for garnishing and cooking.',
    imageUrl: 'https://images.unsplash.com/photo-1563565375004-7d5b6a2c2b8d?w=300',
    inStock: true,
  },
  {
    name: 'Fresh Apples',
    category: 'fruit',
    regularPrice: 400,
    bulkPrice: 350,
    unit: 'kg',
    minBulkQuantity: 100,
    description: 'Crisp and sweet apples. Perfect for desserts, salads, and fresh consumption.',
    imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300',
    inStock: true,
  },
  {
    name: 'Bananas',
    category: 'fruit',
    regularPrice: 150,
    bulkPrice: 100,
    unit: 'kg',
    minBulkQuantity: 100,
    description: 'Perfectly ripe bananas. Great for smoothies, desserts, and daily fruit servings.',
    imageUrl: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300',
    inStock: true,
  },
];

// Create orders without orderId - let the pre-save hook generate them
const orders = [
  {
    customerName: 'Taj Hotels & Resorts',
    customerEmail: 'procurement@tajhotels.com',
    customerPhone: '+91-22-66666666',
    companyName: 'Taj Hotels',
    items: [
      { productName: 'Premium Potatoes', quantity: 200, price: 17, total: 3400 },
      { productName: 'Red Onions', quantity: 150, price: 15, total: 2250 },
      { productName: 'Roma Tomatoes', quantity: 100, price: 35, total: 3500 },
    ],
    totalQuantity: 450,
    totalAmount: 653375,
    status: 'Delivered',
    orderDate: new Date('2026-01-15'),
    deliveryDate: new Date('2026-01-16'),
    deliveryAddress: {
      street: 'Nariman Point',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400021',
      country: 'India'
    }
  },
  {
    customerName: 'Air India Catering',
    customerEmail: 'catering@airindia.in',
    customerPhone: '+91-22-66668888',
    companyName: 'Air India',
    items: [
      { productName: 'Fresh Apples', quantity: 300, price: 350, total: 105000 },
      { productName: 'Bananas', quantity: 250, price: 100, total: 25000 },
      { productName: 'Seedless Grapes', quantity: 150, price: 180, total: 27000 },
    ],
    totalQuantity: 700,
    totalAmount: 1495734,
    status: 'Processing',
    orderDate: new Date('2026-02-14'),
    deliveryDate: new Date('2026-02-17'),
    deliveryAddress: {
      street: 'Santacruz East',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400029',
      country: 'India'
    }
  },
  {
    customerName: 'Marriott International',
    customerEmail: 'purchasing@marriott.com',
    customerPhone: '+91-22-66993333',
    companyName: 'Marriott Hotels',
    items: [
      { productName: 'Organic Carrots', quantity: 100, price: 45, total: 4500 },
      { productName: 'Fresh Broccoli', quantity: 80, price: 110, total: 8800 },
      { productName: 'Bell Peppers (Mix)', quantity: 120, price: 200, total: 24000 },
    ],
    totalQuantity: 300,
    totalAmount: 1195539,
    status: 'Processing',
    orderDate: new Date('2026-01-14'),
    deliveryDate: new Date('2026-01-16'),
    deliveryAddress: {
      street: 'Juhu Beach',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400049',
      country: 'India'
    }
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    // Clear existing data
    await Product.deleteMany();
    await Order.deleteMany();
    console.log('✅ Cleared existing products and orders');
    
    // Insert products
    const insertedProducts = await Product.insertMany(products);
    console.log(`✅ Inserted ${insertedProducts.length} products`);
    
    // Insert orders one by one to ensure orderId generation works
    console.log('📝 Inserting orders...');
    const insertedOrders = [];
    for (const orderData of orders) {
      const order = new Order(orderData);
      await order.save();
      insertedOrders.push(order);
      console.log(`   ✓ Created order: ${order.orderId} for ${order.companyName}`);
    }
    
    console.log(`\n✅ Inserted ${insertedOrders.length} orders`);
    
    console.log('\n�� Database seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - Products: ${insertedProducts.length}`);
    console.log(`   - Orders: ${insertedOrders.length}`);
    
    console.log('\n📝 Order IDs created:');
    insertedOrders.forEach(order => {
      console.log(`   - ${order.orderId}: ${order.companyName} (${order.status})`);
    });
    
    await mongoose.connection.close();
    console.log('\n🔌 Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error seeding database:', error.message);
    if (error.message.includes('ECONNREFUSED')) {
      console.log('\n💡 Make sure MongoDB is running:');
      console.log('   Run: brew services start mongodb-community');
    }
    process.exit(1);
  }
};

seedDatabase();
