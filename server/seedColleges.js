import mongoose from 'mongoose';
import dotenv from 'dotenv';
import College from './models/College.js';

dotenv.config();

const colleges = [
  {
    name: 'Indian Institute of Technology Delhi',
    email: 'placement@iitd.ac.in',
    password: 'iitd123',
    code: 'IITD',
    address: 'Hauz Khas, New Delhi, Delhi 110016',
    phone: '+91-11-2659-1000'
  },
  {
    name: 'Indian Institute of Technology Bombay',
    email: 'placement@iitb.ac.in',
    password: 'iitb123',
    code: 'IITB',
    address: 'Powai, Mumbai, Maharashtra 400076',
    phone: '+91-22-2572-2545'
  }
];

const seedColleges = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await College.deleteMany({});
    console.log('Cleared existing colleges');

    await College.insertMany(colleges);
    console.log('Colleges seeded successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding colleges:', error);
    process.exit(1);
  }
};

seedColleges();