const mongoose = require('mongoose');

const SongSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
    },
    artist: {
        type: String,
        required: true,
    },
    albumArt: {
        type: String,
    },
    previewUrl: {
        type: String,
    },
    externalUrl: {
        type: String,
    },
    uri: {
        type: String,
    },
    mood: {
        type: String,
        required: true,
        enum: ['Happy', 'Sad', 'Energetic', 'Romantic']
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Song', SongSchema);
