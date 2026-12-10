import bcrypt from 'bcryptjs';
import { getPrimaryAdminEmail } from './admin.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
import { sampleProducts } from '../data/sampleProducts.js';

// Idempotent: creates the first admin and sample products only when missing.
export async function bootstrapData() {
  if (!process.env.JWT_SECRET) console.warn('JWT_SECRET is not set; login will fail');
  if (!(await User.exists({ role: 'admin' }))) {
    const email = getPrimaryAdminEmail();
    const password = process.env.ADMIN_PASSWORD;
    if (!password || password.length < 6) {
      throw new Error('Set ADMIN_PASSWORD to a password with at least 6 characters before creating the admin.');
    }
    const existing = await User.findOne({ email });
    if (existing) {
      existing.role = 'admin';
      existing.active = true;
      await existing.save();
    } else {
      await User.create({ name: 'Admin', email, password: await bcrypt.hash(password, 10), role: 'admin' });
      console.log(`Created admin ${email}`);
    }
  }
  if ((await Product.estimatedDocumentCount()) === 0) {
    await Product.insertMany(sampleProducts);
    console.log('Inserted sample products');
  }
}
