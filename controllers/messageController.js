// Import the Message model
const Message = require('../models/Message');

// Logic to receive and save a new message from a client
const sendMessage = async (req, res) => {
    try {
        // Extract data from the request body
        const { name, email, projectDetails } = req.body;
        
        // Create a new message instance
        const newMessage = new Message({
            name,
            email,
            projectDetails
        });

        // Save the message to the database
        const savedMessage = await newMessage.save();
        
        // Send a success response back to the frontend
        res.status(201).json({ 
            success: true, 
            message: "Your message has been sent successfully. We will contact you soon!" 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: "Failed to send message. Please try again later.", 
            error: error.message 
        });
    }
};

// Logic to get all messages (for your future admin dashboard)
const getMessages = async (req, res) => {
    try {
        // Fetch all messages sorted by newest first
        const messages = await Message.find().sort({ createdAt: -1 });
        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: "Could not fetch messages", 
            error: error.message 
        });
    }
};

// Export the functions
module.exports = { sendMessage, getMessages };