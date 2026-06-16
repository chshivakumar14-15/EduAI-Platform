const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const sendEmail = require('../utils/sendEmail');

// In-memory store for demo
const messages = [];

// @route POST /api/contact
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email required'),
    body('subject').notEmpty().withMessage('Subject is required'),
    body('message')
      .isLength({ min: 10 })
      .withMessage('Message must be at least 10 characters')
  ],
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { name, email, subject, message } = req.body;

    try {
      let Contact;

      try {
        Contact = require('../models/Contact');
      } catch (e) {}

      if (Contact) {
        await Contact.create({
          name,
          email,
          subject,
          message
        });
      } else {
        messages.push({
          name,
          email,
          subject,
          message,
          createdAt: new Date()
        });
      }

      await sendEmail({
        email: process.env.EMAIL_USER,
        subject: `New Contact Form: ${subject}`,
        message: `
Name: ${name}
Email: ${email}

Message:
${message}
        `
      });

      res.status(201).json({
        success: true,
        message: `Thank you ${name}! We'll get back to you within 24 hours.`
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

module.exports = router;
