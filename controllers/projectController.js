// Import the Project model
const Project = require('../models/Project');

// Logic to get all projects from the database
const getProjects = async (req, res) => {
    try {
        // Fetch all projects and sort them by newest first
        const projects = await Project.find().sort({ createdAt: -1 });
        res.status(200).json(projects);
    } catch (error) {
        res.status(500).json({ message: "Server Error: Could not fetch projects", error: error.message });
    }
};

// Logic to add a new project to the database
const addProject = async (req, res) => {
    try {
        // Get project details from the client request body
        const { title, description, techStack, imageUrl, liveLink, githubLink } = req.body;
        
        // Create a new project instance
        const newProject = new Project({
            title,
            description,
            techStack,
            imageUrl,
            liveLink,
            githubLink
        });

        // Save it to MongoDB
        const savedProject = await newProject.save();
        res.status(201).json(savedProject);
    } catch (error) {
        res.status(500).json({ message: "Failed to add project", error: error.message });
    }
};

// Export the functions
module.exports = { getProjects, addProject };