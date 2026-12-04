import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import User from './models/User.js';
import Post from './models/Post.js';
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (req, res) => res.json({ message: 'Schema Reference API' }));
app.post('/users', async (req, res) => {
  try {
    const user = await User.create({ name: req.body.name, email: req.body.email });
    res.status(201).json(user);
  } catch (error) {
    res.status(error.code === 11000 ? 409 : 400).json({ message: error.code === 11000 ? 'Email already exists' : error.message });
  }
});
app.get('/users', async (req, res) => {
  try { res.json(await User.find().sort({ name: 1 })); }
  catch (error) { res.status(500).json({ message: error.message }); }
});
app.post('/posts', async (req, res) => {
  try {
    const { title, content, user } = req.body;
    if (!mongoose.isValidObjectId(user) || !await User.exists({ _id: user })) {
      return res.status(400).json({ message: 'Select a valid user' });
    }
    const post = await Post.create({ title, content, user });
    res.status(201).json(await post.populate('user', 'name email'));
  } catch (error) { res.status(400).json({ message: error.message }); }
});
app.get('/posts', async (req, res) => {
  try { res.json(await Post.find().populate('user', 'name email').sort({ createdAt: -1 })); }
  catch (error) { res.status(500).json({ message: error.message }); }
});
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/schema_reference')
  .then(() => app.listen(process.env.PORT || 5000, () => console.log('Server running')))
  .catch(error => { console.error('MongoDB connection failed:', error.message); process.exit(1); });
