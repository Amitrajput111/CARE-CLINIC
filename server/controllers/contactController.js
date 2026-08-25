const ContactMessage = require('../models/ContactMessage');

const submitContactMessage = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    const contact = await ContactMessage.create({
      name,
      email: email.toLowerCase(),
      phone: phone || '',
      subject,
      message
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for contacting CARE CLINIC. Our team will get back to you within 2-4 business hours.',
      contactId: contact._id
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { submitContactMessage };
