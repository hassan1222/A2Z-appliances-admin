const Contact = require('../models/Contact');  // Mongoose schema

const sendContactMessage = async (req, res) => {
    try {
        const { firstName, lastName, email, phoneNumber, address, message } = req.body;

        // Save contact message in the database
        const newContact = new Contact({ firstName, lastName, email, phoneNumber, address, message });
        await newContact.save();

        
        res.status(200).json({ success: true, message: 'Message sent and saved successfully.' });
    } catch (error) {
        console.error('Error sending message:', error);
        res.status(500).json({ success: false, message: 'Failed to send message.' });
    }
};

const getAllMessages = async (req, res) => {
    try {
        const messages = await Contact.find().sort({ createdAt: -1 });  // Newest first
        res.status(200).json(messages);
    } catch (error) {
        console.error('Error fetching messages:', error);
        res.status(500).json({ success: false, message: 'Failed to fetch messages.' });
    }
};

module.exports = {
    sendContactMessage,
    getAllMessages
};
