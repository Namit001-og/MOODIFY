const express = require('express');
const router = express.Router();
const Song = require('../models/Song');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/music/:mood
// @desc    Get random songs based on mood from database
// @access  Private
router.get('/:mood', protect, async (req, res) => {
    const { mood } = req.params;

    try {
        console.log(`Mood requested: ${mood}`);
        
        // Fetch up to 50 songs matching the mood (case-insensitive)
        const songs = await Song.find({ 
            mood: { $regex: new RegExp(`^${mood}$`, 'i') } 
        }).limit(50);

        console.log(`Songs found for ${mood}: ${songs.length}`);

        if (songs.length === 0) {
            return res.status(404).json({ message: 'No songs found for this mood in the database' });
        }

        // Format to match frontend expectations
        const formattedTracks = songs.map(track => ({
            id: track.id || track._id.toString(),
            name: track.name,
            artist: track.artist,
            albumArt: track.albumArt,
            previewUrl: track.previewUrl,
            externalUrl: track.externalUrl,
            uri: track.uri
        }));

        res.json(formattedTracks);
    } catch (error) {
        console.error('Database Music Error:', error.message);
        res.status(500).json({ message: 'Failed to fetch music from database' });
    }
});

module.exports = router;
