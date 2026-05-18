const Progress = require('../models/Progress');

// ─── Get progress for logged-in user ─────────
// GET /api/progress
const getProgress = async (req, res) => {
  try {
    let progress = await Progress.findOne({ userId: req.user._id });
    if (!progress) {
      // Create a fresh progress document on first access
      progress = await Progress.create({ userId: req.user._id });
    }
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── Update progress for logged-in user ──────
// PUT /api/progress
const updateProgress = async (req, res) => {
  try {
    const allowed = [
      'skillsCompleted', 'xp', 'quizScore', 'careerViews',
      'resumeFilled', 'storiesRead', 'resourcesBookmarked',
      'badges', 'streak', 'lastVisit', 'favorites', 'bookmarks'
    ];

    const updates = {};
    allowed.forEach(field => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const progress = await Progress.findOneAndUpdate(
      { userId: req.user._id },
      { $set: updates },
      { new: true, upsert: true }
    );

    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProgress, updateProgress };
