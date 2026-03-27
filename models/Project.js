// Import mongoose
const mongoose = require('mongoose');

// Define the Project schema
const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    techStack: {
        // Array of strings to store multiple technologies (e.g., ['Node.js', 'React', 'MongoDB'])
        type: [String], 
        required: true
    },
    imageUrl: {
        // Link to the project screenshot (we will host images online for the responsive frontend)
        type: String,
        required: true
    },
    liveLink: {
        type: String,
        required: false
    },
    githubLink: {
        type: String,
        required: false
    }
}, {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true 
});

// Export the model
module.exports = mongoose.model('Project', projectSchema);