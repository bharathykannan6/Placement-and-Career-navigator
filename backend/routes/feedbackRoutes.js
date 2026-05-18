const express = require('express');
const router = express.Router();
const { submitFeedback, getAllFeedback } = require('../controllers/feedbackController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', submitFeedback);              // public — anyone can submit feedback
router.get('/',  protect, getAllFeedback);     // admin only

module.exports = router;
