import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getPrimaryAdminEmail, isPrimaryAdminEmail } from '../config/admin.js';
import User from '../models/User.js';

function tokenFor(user) { return jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' }); }
function safeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    isPrimaryAdmin: isPrimaryAdminEmail(user.email)
  };
}
function normalizedEmail(email) { return typeof email === 'string' ? email.trim().toLowerCase() : ''; }
function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }

function handleAuthError(res, error, action) {
  if (error?.code === 11000) return res.status(409).json({ message: 'Email already registered' });
  if (error?.name === 'ValidationError') return res.status(400).json({ message: error.message });
  console.error(`${action} failed:`, error);
  return res.status(500).json({ message: `${action} failed. Please try again later.` });
}

async function ensurePrimaryAdmin(user) {
  if (isPrimaryAdminEmail(user.email) && user.role !== 'admin') {
    user.role = 'admin';
    await user.save();
  }
  return user;
}

export async function register(req, res) {
  try {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = normalizedEmail(req.body?.email);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!name || !email || !password) return res.status(400).json({ message: 'Name, email and password are required' });
    if (!isValidEmail(email)) return res.status(400).json({ message: 'Enter a valid email address' });
    if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });
    if (email === getPrimaryAdminEmail()) {
      return res.status(403).json({ message: 'This email is reserved for the administrator account' });
    }
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: 'Email already registered' });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
    res.status(201).json({ token: tokenFor(user), user: safeUser(user) });
  } catch (error) {
    return handleAuthError(res, error, 'Registration');
  }
}

export async function login(req, res) {
  try {
    const email = normalizedEmail(req.body?.email);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });
    if (!isValidEmail(email)) return res.status(400).json({ message: 'Enter a valid email address' });
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Invalid email or password' });
    if (user.active === false) return res.status(403).json({ message: 'This account is inactive. Contact an administrator.' });
    await ensurePrimaryAdmin(user);
    res.json({ token: tokenFor(user), user: safeUser(user) });
  } catch (error) {
    return handleAuthError(res, error, 'Login');
  }
}

export async function me(req, res) {
  const user = await ensurePrimaryAdmin(req.user);
  res.json({ user: safeUser(user) });
}
