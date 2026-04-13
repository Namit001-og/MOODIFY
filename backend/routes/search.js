const express = require('express');
const router = express.Router();
const Song = require('../models/Song');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/search?q=query
// @desc    Search songs
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const query = req.query.q;
        if (!query) {
            return res.json([]);
        }

        const regex = new RegExp(query, 'i');

        const songs = await Song.find({
            $or: [
                { name: { $regex: regex } },
                { artist: { $regex: regex } },
                { mood: { $regex: regex } }
            ]
        }).limit(20);

        const formattedTracks = songs.map(track => ({
            id: track.id || (track._id ? track._id.toString() : ''),
            name: track.name,
            artist: track.artist,
            albumArt: track.albumArt,
            previewUrl: track.previewUrl,
            externalUrl: track.externalUrl,
            uri: track.uri,
            mood: track.mood
        }));

        res.json(formattedTracks);
    } catch (error) {
        console.error('Search API Error:', error.message);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
