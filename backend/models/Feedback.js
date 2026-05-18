const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema(
  {
    name:     { type: String, default: 'Anonymous', trim: true },
    email:    { type: String, default: '', trim: true },
    category: { type: String, default: 'General Feedback' },
    rating:   { type: Number, min: 1, max: 5, default: 5 },
    message:  { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Feedback', feedbackSchema);
