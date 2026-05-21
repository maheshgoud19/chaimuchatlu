import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';

import authRoutes from './routes/auth.js';
import storyRoutes from './routes/stories.js';
import commentRoutes from './routes/comments.js';
import userRoutes from './routes/users.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/stories', storyRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('ChaiMuchatlu API is running...');
});

import { MongoMemoryServer } from 'mongodb-memory-server';

// Database connection
const connectDB = async () => {
  let uri = process.env.MONGO_URI;
  if (!uri || uri.includes('127.0.0.1')) {
    const mongoServer = await MongoMemoryServer.create();
    uri = mongoServer.getUri();
  }
  
  mongoose.connect(uri)
    .then(() => {
      console.log('Connected to MongoDB');
      app.listen(process.env.PORT || 5000, () => {
        console.log(`Server is running on port ${process.env.PORT || 5000}`);
      });
    })
    .catch((err) => {
      console.error('MongoDB connection error:', err);
    });
};

connectDB();
