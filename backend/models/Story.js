const mongoose = require('mongoose');

const storySchema = new mongoose.Schema(
  {
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    name:    { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    role:    { type: String, default: 'Intern', trim: true },
    package: { type: String, default: '', trim: true },
    text:    { type: String, required: true },
    likes:   { type: Number, default: 0 },
    likedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Story', storySchema);
