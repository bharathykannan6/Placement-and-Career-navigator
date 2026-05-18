const express = require('express');
const router = express.Router();
const { getStories, createStory, toggleLike } = require('../controllers/storyController');
const { protect } = require('../middleware/authMiddleware');

router.get('/',           getStories);           // public — anyone can read stories
router.post('/',          protect, createStory); // must be logged in to submit
router.put('/:id/like',   protect, toggleLike);  // must be logged in to like

module.exports = router;
