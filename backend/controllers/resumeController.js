const Resume = require('../models/Resume');

// ─── Get resume for logged-in user ───────────
// GET /api/resume
const getResume = async (req, res) => {
  try {
    let resume = await Resume.findOne({ userId: req.user._id });
    if (!resume) {
      resume = await Resume.create({ userId: req.user._id });
    }
    res.json(resume);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── Save/Update resume ───────────────────────
// PUT /api/resume
const updateResume = async (req, res) => {
  try {
    const allowed = [
      'personalInfo', 'summary', 'education',
      'skills', 'experience', 'projects', 'certifications', 'atsScore'
    ];

    const updates = {};
    allowed.forEach(field => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const resume = await Resume.findOneAndUpdate(
      { userId: req.user._id },
      { $set: updates },
      { new: true, upsert: true }
    );

    res.json(resume);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getResume, updateResume };
