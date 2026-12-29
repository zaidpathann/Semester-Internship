import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../models/User.js';
import { connectDB } from '../config/db.js';

async function seedAdmin() {
  const mongoUri = process.env.MONGO_URI || '';
  const name = (process.env.ADMIN_NAME || 'AirVault Admin').trim();
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';

  if (!mongoUri) {
    console.error('MONGO_URI is required in server/.env to seed an admin account.');
    process.exit(1);
  }

  if (!email || password.length < 6) {
    console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD (min 6 chars) in environment variables.');
    process.exit(1);
  }

  const connected = await connectDB(mongoUri);
  if (!connected) {
    process.exit(1);
  }

  try {
    const existing = await User.findOne({ email });
    if (existing) {
      existing.role = 'admin';
      existing.isActive = true;
      await existing.save();
      console.log(`Updated existing user (${email}) to role: admin`);
    } else {
      await User.create({
        name,
        email,
        password,
        role: 'admin',
      });
      console.log(`Created admin user: ${email}`);
    }
  } finally {
    await mongoose.disconnect();
  }
}

seedAdmin().catch((error) => {
  console.error('Failed to seed admin user:', error.message);
  process.exit(1);
});
