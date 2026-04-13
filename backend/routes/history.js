const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/history
// @desc    Add song to user history
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const userId = req.user.id;
        const { songId, title, artist, imageUrl } = req.body;

        const newHistoryItem = { songId, title, artist, imageUrl, playedAt: Date.now() };

        // Use findByIdAndUpdate to push directly in the DB
        // This completely skips Mongoose hooks that might be failing!
        const user = await User.findByIdAndUpdate(
            userId,
            {
                $push: {
                    history: {
                        $each: [newHistoryItem],
                        $position: 0,
                        $slice: 50
                    }
                }
            },
            { new: true }
        );

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(201).json(user.history);
    } catch (error) {
        console.error('History Add Error:', error.message);
        res.status(500).json({ message: 'Server error adding to history' });
    }
});

// @route   GET /api/history
// @desc    Get user history
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const userId = req.user.id;
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user.history);
    } catch (error) {
        console.error('History Fetch Error:', error.message);
        res.status(500).json({ message: 'Server error fetching history' });
    }
});

module.exports = router;
