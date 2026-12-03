import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const makeToken = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1d' });
const safeUser = user => ({ id: user._id, name: user.name, email: user.email, role: user.role });

export async function register(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 8)
      return res.status(400).json({ message: 'Name, email and password (at least 8 characters) are required' });
    if (await User.findOne({ email })) return res.status(409).json({ message: 'Email already registered' });
    // Public registration can only create participant accounts.
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12), role: 'PARTICIPANT' });
    res.status(201).json({ token: makeToken(user._id), user: safeUser(user) });
  } catch (err) { res.status(500).json({ message: 'Registration failed' }); }
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email || '').toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password || '', user.password)))
    return res.status(401).json({ message: 'Invalid email or password' });
  res.json({ token: makeToken(user._id), user: safeUser(user) });
}

export async function me(req, res) { res.json({ user: safeUser(req.user) }); }
