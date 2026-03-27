// Import Express and initialize the router
const express = require('express');
const router = express.Router();

// Import the controller functions
const { getProjects, addProject } = require('../controllers/projectController');

// Define the routes
// GET request will fetch projects, POST request will add a new project
router.route('/').get(getProjects).post(addProject);

// Export the router
module.exports = router;