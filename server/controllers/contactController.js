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
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 4;
        const searchTerm = req.query.search || '';

        // Create a search query
        const searchQuery = searchTerm 
            ? { 
                $or: [
                    { firstName: { $regex: searchTerm, $options: 'i' } },
                    { lastName: { $regex: searchTerm, $options: 'i' } },
                    { email: { $regex: searchTerm, $options: 'i' } },
                    { message: { $regex: searchTerm, $options: 'i' } }
                ]
            } 
            : {};

        // If searching, return all matching results without pagination
        if (searchTerm) {
            const messages = await Contact.find(searchQuery).sort({ createdAt: -1 });
            return res.json({ 
                success: true, 
                messages,
                totalPages: 1,
                totalMessages: messages.length
            });
        }

        // Pagination with sorting
        const totalMessages = await Contact.countDocuments(searchQuery);
        const totalPages = Math.ceil(totalMessages / limit);

        const messages = await Contact.find(searchQuery)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        res.json({ 
            success: true, 
            messages,
            totalPages,
            totalMessages
        });
    } catch (error) {
        console.error('Error fetching messages:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to fetch messages.',
            error: error.message 
        });
    }
};

module.exports = {
    sendContactMessage,
    getAllMessages
};
