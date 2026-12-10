import mongoose from 'mongoose';

let connectionPromise;

export const connectDB = async () => {
  const uri = process.env.MONGO_URI?.trim();
  if (!uri) {
    throw new Error('MONGO_URI is not configured.');
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(uri)
      .then((connection) => {
        console.log('MongoDB Connected Successfully!');
        return connection;
      })
      .catch((error) => {
        connectionPromise = undefined;
        console.error('MongoDB Connection Failed:', error.message);
        throw error;
      });
  }

  return connectionPromise;
};