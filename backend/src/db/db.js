const mongoose = require('mongoose');

async function connectDB() {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        const msg = 'MONGODB_URI is not set. Please set MONGODB_URI in your .env or environment variables.';
        console.error(msg);
        // Return a rejected promise so callers can handle it (or we can exit in server.js)
        return Promise.reject(new Error(msg));
    }

    try {
        await mongoose.connect(uri);
        console.log('mongoDB connected');
    } catch (err) {
        console.error('mongoDB connection error: ', err);
        // Re-throw so caller can decide whether to exit the process
        throw err;
    }
}

module.exports = connectDB;