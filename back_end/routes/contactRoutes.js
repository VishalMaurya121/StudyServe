const express = require('express');
const router = express.Router();
const { sendContactMessage } = require('../controllers/contactController');

// @desc    Send contact message
// @route   POST /api/v1/contact
// @access  Public
router.post('/contact', sendContactMessage);

module.exports = router;