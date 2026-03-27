// Import mongoose
const mongoose = require('mongoose');

// Define the Message schema
const messageSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    projectDetails: {
        type: String,
        required: true
    },
    isRead: {
        // To track if you have read the message in your future admin dashboard
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// Export the model
module.exports = mongoose.model('Message', messageSchema);