import validator from 'validator';
import ContactMessage from '../models/ContactMessage.js';

export async function createContactMessage(req, res) {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: 'Please provide a valid email address.' });
    }

    const savedMessage = await ContactMessage.create({ name, email, subject, message });

    return res.status(201).json({
      message: 'Message sent successfully.',
      data: {
        id: savedMessage._id,
        name: savedMessage.name,
        email: savedMessage.email,
        subject: savedMessage.subject
      }
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to save message. Please try again.' });
  }
}
