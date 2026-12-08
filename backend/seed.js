require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Hub = require('./models/Hub');

const hubs = [
  {
    name: 'Ahmedabad Central Hub',
    city: 'Ahmedabad',
    pincode: '380001',
    isOperational: true,
  },
  {
    name: 'Vadodara Express Hub',
    city: 'Vadodara',
    pincode: '390001',
    isOperational: true,
  },
  {
    name: 'Surat South Hub',
    city: 'Surat',
    pincode: '395001',
    isOperational: false,
  },
];

const seedHubs = async () => {
  try {
    await connectDB();
    await Hub.deleteMany({});
    const inserted = await Hub.insertMany(hubs);
    console.log(`Seeded ${inserted.length} hubs`);
    await mongoose.connection.close();
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
};

seedHubs();
