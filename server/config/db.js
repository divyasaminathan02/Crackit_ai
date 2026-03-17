import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error('\n⚠️  Please ensure MongoDB is running or update MONGODB_URI in .env file');
    console.error('   Option 1: Start local MongoDB with "mongod" command');
    console.error('   Option 2: Use MongoDB Atlas (free cloud database)');
    process.exit(1);
  }
};

export default connectDB;
