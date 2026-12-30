// Main server file: starts Express and connects the application to MongoDB.
require('dotenv').config();

const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/student_record_manager';

// Middleware: read JSON request bodies and serve frontend files.
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// REST API routes.
app.use('/api/students', studentRoutes);

// Simple health-check route to confirm that the server is running.
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Student Record Manager server is running.' });
});

// Connect to MongoDB before accepting requests.
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB successfully.');
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
    console.error('Check that MongoDB is running and MONGODB_URI in .env is correct.');
    process.exit(1);
  });
