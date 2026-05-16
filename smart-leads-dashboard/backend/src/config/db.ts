import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/smart_leads';
    await mongoose.connect(mongoUri);
    console.log('🚀 Database engine synced successfully');
  } catch (error) {
    console.error('❌ Database connection drop encountered:', error);
    process.exit(1);
  }
};