const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Song = require('../models/Song');
const { protect, admin } = require('../middleware/authMiddleware');

// @route   GET /api/admin/activity
// @desc    Get latest site activity
// @access  Private/Admin
router.get('/activity', protect, admin, async (req, res) => {
    try {
        const users = await User.find().select('name email history createdAt').lean();
        
        // Build activity list from song history
        let allActivity = [];

        users.forEach(user => {
            // New User activity
            allActivity.push({
                type: 'new_user',
                user: user.email,
                userName: user.name,
                action: 'signed up',
                time: user.createdAt,
            });

            // Song play activity
            if (user.history && user.history.length > 0) {
                user.history.forEach(historyItem => {
                    allActivity.push({
                        type: 'song_play',
                        user: user.email,
                        userName: user.name,
                        action: `played "${historyItem.title}"`,
                        time: historyItem.playedAt,
                    });
                });
            }
        });

        // Sort by time descending and take top 20
        allActivity.sort((a, b) => new Date(b.time) - new Date(a.time));
        const limitedActivity = allActivity.slice(0, 20);

        // Stats
        const userCount = await User.countDocuments();
        const songCount = await Song.countDocuments();
        
        // Sum total logins
        const allUsers = await User.find().select('totalLogins');
        const loginCount = allUsers.reduce((sum, u) => sum + (u.totalLogins || 0), 0);

        res.json({
            stats: { users: userCount, songs: songCount, logins: loginCount },
            activity: limitedActivity
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
