const express = require('express');
const dotenv = require('dotenv');
const colors = require('colors');
const cors = require('cors');
const connectDB = require('./config/db');
const https = require('https'); // Self-ping er jonno dorkar

// Load env vars from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors()); 
app.use(express.json()); 

// 1. Basic Route for Testing
app.get('/', (req, res) => {
    res.send('Rubber Export API is running...');
});

// 2. Routes
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/inquiries', require('./routes/inquiryRoutes'));

// --- Error Handler ---
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`.yellow.bold);

    // --- Render Keep-Alive Logic ---
    // Render-e deploy korar por tomar backend URL ta ekhane dibe
    const URL = "https://your-app-name.onrender.com"; 

    setInterval(() => {
        https.get(URL, (res) => {
            console.log(`Self-ping sent to ${URL}: Status ${res.statusCode}`.cyan);
        }).on('error', (err) => {
            console.log("Self-ping failed: " + err.message);
        });
    }, 600000); // 600,000ms = 10 Minutes
});

process.on('unhandledRejection', (err, promise) => {
    console.log(`Error: ${err.message}`.red);
});

module.exports = server;