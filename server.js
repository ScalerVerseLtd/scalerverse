// Import required core modules
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables from the .env file
dotenv.config();

// Call the function to connect to the database
connectDB();

// Initialize the Express application
const app = express();

// Set up middleware
// cors() allows your frontend to securely communicate with this backend
app.use(cors()); 
// express.json() allows the server to accept and parse JSON data from the client
app.use(express.json());
// Define API routes
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/messages', require('./routes/messageRoutes'));

// Create a basic default route to test if the server is working
app.get('/', (req, res) => {
    res.json({ message: "Welcome to the ScalerVerse API" });
});

// Set the port from environment variables or default to 5000
const PORT = process.env.PORT || 5000;

// Start listening on the specified port
app.listen(PORT, () => {
    console.log(`Server is running successfully on port ${PORT}`);
});