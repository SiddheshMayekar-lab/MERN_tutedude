require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const app = express();
const users = [];
const secret = process.env.JWT_SECRET;
if (!secret) throw new Error('Set JWT_SECRET in .env');
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());
app.get('/', (req, res) => res.json({ message: 'JWT Authentication API' }));
app.post('/register', async (req, res) => {
    const { username, password } = req.body || {};
    if (typeof username !== 'string' || !username.trim() || typeof password !== 'string' || password.length < 6 || Buffer.byteLength(password) > 72) return res.status(400).json({ message: 'Enter a username and password of at least 6 characters (maximum 72 bytes).' });
    const name = username.trim();
    const hash = await bcrypt.hash(password, 10);
    if (users.some(user => user.username === name)) return res.status(409).json({ message: 'Username already exists' });
    users.push({ username: name, password: hash });
    res.status(201).json({ message: 'Registration successful. Please log in.' });
});
app.post('/login', async (req, res) => {
    const { username, password } = req.body || {};
    if (typeof username !== 'string' || typeof password !== 'string') return res.status(400).json({ message: 'Enter username and password' });
    const user = users.find(user => user.username === username.trim());
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ username: user.username }, secret, { expiresIn: '1h', algorithm: 'HS256' });
    res.json({ token });
});
function authenticate(req, res, next) {
    const header = req.headers.authorization || '';
    if (!header.startsWith('Bearer ')) return res.status(401).json({ message: 'Token required' });
    try {
        req.user = jwt.verify(header.slice(7), secret, { algorithms: ['HS256'] });
        next();
    } catch {
        res.status(401).json({ message: 'Invalid or expired token' });
    }
}
app.get('/protected', authenticate, (req, res) => res.json({ message: 'You have accessed the protected route!', username: req.user.username }));
app.listen(process.env.PORT || 5000, () => console.log('Authentication API running'));
