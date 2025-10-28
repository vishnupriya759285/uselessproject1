const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
const productsRouter = require('./routes/products');
app.use('/api/products', productsRouter);

// Healthcheck
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Database connection
// Prefer environment variable but fall back to the provided Atlas URI if not set.
const fallbackUri = 'mongodb+srv://vishnupriya759285_db_user:g8NyGVE314hPztwn@cluster0.eklczsm.mongodb.net/?appName=Cluster0';
const mongoUri = process.env.MONGO_URI || fallbackUri;

mongoose.set('strictQuery', false);
mongoose
  .connect(mongoUri, { dbName: process.env.DB_NAME || 'ecommerce' })
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

// Basic error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});
