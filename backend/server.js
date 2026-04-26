const express = require('express');
const dotenv = require('dotenv');
const colors = require('colors');
const cors = require('cors');
const connectDB = require('./config/db');

// Load env vars from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors()); // Frontend theke request allow korar jonno
app.use(express.json()); // JSON data handle korar jonno

// --- Routes ---

// 1. Basic Route for Testing
app.get('/', (req, res) => {
    res.send('Rubber Export API is running...');
});

// 2. Product Routes
// Amra pore 'api/admin/products' e products add korar logic dibo
app.use('/api/products', require('./routes/productRoutes'));

// 3. Inquiry/Quote Routes
// Jeta amader Home page er form theke data nibe
app.use('/api/inquiries', require('./routes/inquiryRoutes'));

// --- Error Handler (Optional but Recommended) ---
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

// Port Configuration
const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(
        `🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`.yellow.bold
    );
});

// Handle unhandled promise rejections (Like DB connection issues)
process.on('unhandledRejection', (err, promise) => {
    console.log(`Error: ${err.message}`.red);
    // Close server & exit process
    // server.close(() => process.exit(1));
});