const mongoose = require('mongoose');
const User = require('./models/User');
const Song = require('./models/Song');
const dotenv = require('dotenv');

dotenv.config({ path: '../.env' }); // Adjust for root .env

const checkDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/moodify');
        const userCount = await User.countDocuments();
        const songCount = await Song.countDocuments();
        console.log(`Users: ${userCount}`);
        console.log(`Songs: ${songCount}`);
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkDB();
