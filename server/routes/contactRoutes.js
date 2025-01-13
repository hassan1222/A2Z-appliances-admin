const express = require('express');
const router = express.Router();
const { sendContactMessage, getAllMessages } = require('../controllers/contactController'); 

router.post('/send', sendContactMessage);

router.get('/messages', getAllMessages);

module.exports = router;
