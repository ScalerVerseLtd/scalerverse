const Message = require('../models/Message');
const nodemailer = require('nodemailer'); // Import nodemailer

const sendMessage = async (req, res) => {
    try {
        const { name, email, projectDetails } = req.body;
        
        // 1. Save to MongoDB Database (Ager kaj tai)
        const newMessage = new Message({ name, email, projectDetails });
        const savedMessage = await newMessage.save();
        
        // 2. Setup Email Transporter (Notun Kaj)
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        // 3. Define the Email Content
        const mailOptions = {
            from: process.env.EMAIL_USER, // Ke pathacche (tomar server)
            to: process.env.EMAIL_USER,   // Kar kache jabe (tomar kachei asbe notification)
            subject: `🔥 New Client Lead from ScalerVerse: ${name}`,
            text: `You have received a new message from your website!\n\nClient Name: ${name}\nClient Email: ${email}\n\nProject Requirements:\n${projectDetails}\n\nLog in to MongoDB Atlas to view all records.`
        };

        // 4. Send the Email
        await transporter.sendMail(mailOptions);
        
        // Send success response to frontend
        res.status(201).json({ 
            success: true, 
            message: "Your message has been sent successfully. We will contact you soon!" 
        });
    } catch (error) {
        console.error("Error saving message or sending email:", error);
        res.status(500).json({ 
            success: false, 
            message: "Failed to send message. Please try again later.", 
            error: error.message 
        });
    }
};

const getMessages = async (req, res) => {
    try {
        const messages = await Message.find().sort({ createdAt: -1 });
        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ success: false, message: "Could not fetch messages", error: error.message });
    }
};

module.exports = { sendMessage, getMessages };