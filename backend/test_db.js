const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Song = require('./models/Song');

dotenv.config();

const checkDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/moodify');
        console.log('Connected to DB');
        const count = await Song.countDocuments();
        console.log('Total songs in DB:', count);
        const moodsWithCounts = await Song.aggregate([
            { $group: { _id: '$mood', count: { $sum: 1 } } }
        ]);
        console.log('Mood Distribution:', moodsWithCounts);
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkDB();
