require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Hub = require('./models/Hub');
const Customer = require('./models/Customer');
(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Hub.deleteMany({});
  await Hub.insertMany([
    { name: 'Alkapuri Hub', city: 'Vadodara', pincode: '390007', isOperational: true },
    { name: 'Ring Road Hub', city: 'Surat', pincode: '395002', isOperational: true },
    { name: 'SG Highway Hub', city: 'Ahmedabad', pincode: '380054', isOperational: true },
    { name: 'Old Port Hub', city: 'Bharuch', pincode: '392001', isOperational: false },
  ]);
  await Customer.deleteOne({ email: 'agent@swiftparcel.com' });
  await Customer.create({ name: 'Demo Agent', email: 'agent@swiftparcel.com', password: await bcrypt.hash('agent123', 10), role: 'agent' });
  console.log('Seeded 4 hubs + agent (agent@swiftparcel.com / agent123)');
  process.exit(0);
})();
