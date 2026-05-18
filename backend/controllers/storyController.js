const Story = require('../models/Story');

// ─── Get all stories ──────────────────────────
// GET /api/stories
const getStories = async (req, res) => {
  try {
    const stories = await Story.find().sort({ createdAt: -1 });
    res.json(stories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── Submit a story ───────────────────────────
// POST /api/stories
const createStory = async (req, res) => {
  try {
    const { name, company, role, package: pkg, text } = req.body;

    if (!name || !company || !text) {
      return res.status(400).json({ message: 'Name, company, and story text are required.' });
    }

    const story = await Story.create({
      authorId: req.user._id,
      name,
      company,
      role: role || 'Intern',
      package: pkg || '',
      text,
    });

    res.status(201).json(story);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── Toggle like on a story ───────────────────
// PUT /api/stories/:id/like
const toggleLike = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    if (!story) return res.status(404).json({ message: 'Story not found.' });

    const userId = req.user._id;
    const alreadyLiked = story.likedBy.some(id => id.toString() === userId.toString());

    if (alreadyLiked) {
      story.likes = Math.max(0, story.likes - 1);
      story.likedBy = story.likedBy.filter(id => id.toString() !== userId.toString());
    } else {
      story.likes += 1;
      story.likedBy.push(userId);
    }

    await story.save();
    res.json({ likes: story.likes, liked: !alreadyLiked });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getStories, createStory, toggleLike };
