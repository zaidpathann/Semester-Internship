import mongoose from 'mongoose';

const CONNECTION_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

export function getDatabaseStatus() {
  const readyState = mongoose.connection.readyState;
  return {
    state: CONNECTION_STATES[readyState] || 'unknown',
    connected: readyState === 1,
  };
}

export async function connectDB(mongoUri) {
  if (!mongoUri) {
    console.warn('MONGO_URI is not set — server started without MongoDB connection');
    return false;
  }

  try {
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
    return true;
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    return false;
  }
}
