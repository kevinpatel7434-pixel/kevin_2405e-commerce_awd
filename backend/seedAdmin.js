import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { getPrimaryAdminEmail } from './config/admin.js';
import { connectDB } from './config/db.js';
import User from './models/User.js';

const email = getPrimaryAdminEmail();
const password = process.env.ADMIN_PASSWORD;

if (!password || password.length < 6) {
  throw new Error('Set ADMIN_PASSWORD to a password with at least 6 characters before seeding the admin.');
}

await connectDB();

try {
  const existing = await User.findOne({ email });
  const hashedPassword = await bcrypt.hash(password, 10);
  if (existing) {
    existing.role = 'admin';
    existing.active = true;
    existing.password = hashedPassword;
    await existing.save();
  } else {
    await User.create({ name: 'Admin', email, password: hashedPassword, role: 'admin' });
  }
  console.log(`Admin ready: ${email}`);
} finally {
  await mongoose.disconnect();
}
