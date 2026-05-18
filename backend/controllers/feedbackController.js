const Feedback = require('../models/Feedback');

// ─── Submit feedback ──────────────────────────
// POST /api/feedback
const submitFeedback = async (req, res) => {
  try {
    const { name, email, category, rating, message } = req.body;

    if (!message) {
      return res.status(400).json({ message: 'Feedback message is required.' });
    }

    const feedback = await Feedback.create({
      name: name || 'Anonymous',
      email: email || '',
      category: category || 'General Feedback',
      rating: rating || 5,
      message,
    });

    res.status(201).json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── Get all feedback (admin only) ───────────
// GET /api/feedback
const getAllFeedback = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admins only.' });
    }
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { submitFeedback, getAllFeedback };
