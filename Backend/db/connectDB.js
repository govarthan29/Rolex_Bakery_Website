import mongoose from 'mongoose';

const connectDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('MongoDB connected');
  } catch (error) {
    console.error(`Error in connecting DB: ${error}`);
    process.exit(1);
  }
};

export default connectDatabase;