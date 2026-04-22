import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import vendorRoutes from './routes/vendorRoutes.js';
import leadRoutes from './routes/leadRoutes.js';
import stageRoutes from './routes/stageRoutes.js';
import automationRuleRoutes from './routes/automationRuleRoutes.js';

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/db-check', (req, res) => {
  const status = mongoose.connection.readyState;
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  res.json({
    status: states[status],
    message: status === 1 ? 'Database is working!' : 'Database is not connected'
  });
});

app.use('/api/users', userRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/stages', stageRoutes);
app.use('/api/automation-rules', automationRuleRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

// Port configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
