// Import the mongoose library to interact with MongoDB
const mongoose = require('mongoose');

// Create an asynchronous function to handle the database connection
const connectDB = async () => {
    try {
        // Attempt to connect using the connection string from environment variables
        const conn = await mongoose.connect(process.env.MONGO_URI);
        
        // Log a success message if connected
        console.log(`MongoDB Connected successfully: ${conn.connection.host}`);
    } catch (error) {
        // Log the error message and stop the server if connection fails
        console.error(`Error connecting to MongoDB: ${error.message}`);
        process.exit(1);
    }
};

// Export the function so we can use it in server.js
module.exports = connectDB;