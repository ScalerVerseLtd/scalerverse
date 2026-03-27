// Import Express and initialize the router
const express = require('express');
const router = express.Router();

// Import the message controller functions
const { sendMessage, getMessages } = require('../controllers/messageController');

// Define the routes
// POST is used by clients submitting the form, GET is used by you to view messages
router.route('/').post(sendMessage).get(getMessages);

// Export the router
module.exports = router;