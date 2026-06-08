import mongoose from 'mongoose';

const connectDB = async (retries = 5) => {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is not defined. Please set it in your environment or .env file.');
  }

  for (let i = 0; i < retries; i++) {
    try {
      const conn = await mongoose.connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 10000,
        socketTimeoutMS: 45000,
        family: 4,
        bufferCommands: false,
      });

      console.log(`✅ MongoDB Connected: ${conn.connection.host}`);

      // Handle connection events for resilience
      mongoose.connection.on('error', (err) => {
        console.error('❌ MongoDB connection error:', err.message);
      });

      mongoose.connection.on('disconnected', () => {
        console.warn('⚠️ MongoDB disconnected. Attempting to reconnect...');
      });

      mongoose.connection.on('reconnected', () => {
        console.log('✅ MongoDB reconnected');
      });

      return; // Success — exit the retry loop
    } catch (error) {
      console.error(`❌ MongoDB connection attempt ${i + 1}/${retries} failed: ${error.message}`);
      if (i < retries - 1) {
        const delay = Math.min(2000 * (i + 1), 10000); // Exponential backoff up to 10s
        console.log(`   Retrying in ${delay / 1000}s...`);
        await new Promise((resolve) => setTimeout(resolve, delay));
      } else {
        throw new Error('Unable to connect to MongoDB after multiple attempts.');
      }
    }
  }
};

export default connectDB;
