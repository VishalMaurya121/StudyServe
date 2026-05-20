const asyncHandler = require('express-async-handler')
const { default: mongoose } = require('mongoose')
const nodemailer = require('nodemailer')
const Contact = require('../models/contectModel')

// @desc    Send contact message
// @route   POST /api/v1/contact
// @access  Public
const sendContactMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body

  // Validation
  if (!name || !email || !subject || !message) {
    res.status(400)
    throw new Error('Please fill in all fields')
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailRegex.test(email)) {
    res.status(400)
    throw new Error('Please provide a valid email')
  }

  // Create transporter
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })

  // Mail options
  const mailOptions = {
    from: email,
    to: process.env.EMAIL_USER,
    subject: `New Contact: ${subject}`,
    html: `
      <div style="font-family:sans-serif;padding:20px">
        <h2>New Contact Message</h2>

        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>

        <div style="margin-top:20px">
          <strong>Message:</strong>
          <p>${message}</p>
        </div>
      </div>
    `,
  }

  // Send email
  await transporter.sendMail(mailOptions)

  const newMessage=await Contact.create({
    name,
    email,
    subject,
    message
  })
  // Console log
  console.log('Contact message received:', {
    name,
    email,
    subject,
    timestamp: new Date().toISOString(),
  })

  res.status(200).json({
    success: true,
    message: 'Message sent successfully. We will get back to you soon!',
  })
})

module.exports = {
  sendContactMessage,
}