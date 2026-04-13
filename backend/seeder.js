const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Song = require('./models/Song');

dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/moodify')
    .then(() => console.log('MongoDB Connected for Seeding'))
    .catch(err => console.error(err));

const happyImage = 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=300&q=80';
const sadImage = 'https://images.unsplash.com/photo-1528498033373-3c6c08e93d79?w=400&q=80';
const energeticImage = 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=400&q=80';
const romanticImage = 'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=400&q=80';

const sampleSongs = [
    // --- HAPPY ---
    { id: 'h1', name: 'Walking on Sunshine', artist: 'Katrina & The Waves', albumArt: happyImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', externalUrl: 'https://open.spotify.com/track/05wIrZSwuaVWhcv5FfqeH0', mood: 'Happy' },
    { id: 'h2', name: 'Happy', artist: 'Pharrell Williams', albumArt: happyImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', externalUrl: 'https://open.spotify.com/track/60nZcImufyMA1MKQY3dcCH', mood: 'Happy' },
    { id: 'h3', name: 'Don\'t Stop Me Now', artist: 'Queen', albumArt: happyImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', externalUrl: 'https://open.spotify.com/track/7hQJA50XrCWABAu5v6QZ4i', mood: 'Happy' },
    { id: 'h4', name: 'Uptown Funk', artist: 'Mark Ronson ft. Bruno Mars', albumArt: happyImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', externalUrl: 'https://open.spotify.com/track/32OlwWuMpZ6b0aN2RZOeMS', mood: 'Happy' },
    { id: 'h5', name: 'Good Vibrations', artist: 'The Beach Boys', albumArt: happyImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', externalUrl: 'https://open.spotify.com/track/6Wlp0GaWGSWTkgUiFo6F5b', mood: 'Happy' },
    { id: 'h6', name: 'Can\'t Stop the Feeling', artist: 'Justin Timberlake', albumArt: happyImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', externalUrl: 'https://open.spotify.com/track/1W76Ls9v9TzM96O2IyS_9u', mood: 'Happy' },

    // --- SAD ---
    { id: 's1', name: 'Someone Like You', artist: 'Adele', albumArt: sadImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', externalUrl: 'https://open.spotify.com/track/4kflIGfjdZJW4ot2ioixTB', mood: 'Sad' },
    { id: 's2', name: 'Fix You', artist: 'Coldplay', albumArt: sadImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', externalUrl: 'https://open.spotify.com/track/7LVHVU3tWfcxj5aiPFEW4Q', mood: 'Sad' },
    { id: 's3', name: 'Hurt', artist: 'Johnny Cash', albumArt: sadImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', externalUrl: 'https://open.spotify.com/track/28cngnQkx1VQqFaJlBZtNS', mood: 'Sad' },
    { id: 's4', name: 'The Sound of Silence', artist: 'Simon & Garfunkel', albumArt: sadImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', externalUrl: 'https://open.spotify.com/track/3MkgGVpbRCCF3sDsGUdFBJ', mood: 'Sad' },
    { id: 's5', name: 'Everybody Hurts', artist: 'R.E.M.', albumArt: sadImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', externalUrl: 'https://open.spotify.com/track/6PypGyiu0Y2lCDBN1XZEnP', mood: 'Sad' },
    { id: 's6', name: 'Stay With Me', artist: 'Sam Smith', albumArt: sadImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', externalUrl: 'https://open.spotify.com/track/5Nm9ER9tH79yZpBrvYp97t', mood: 'Sad' },

    // --- ENERGETIC ---
    { id: 'e1', name: 'Eye of the Tiger', artist: 'Survivor', albumArt: energeticImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', externalUrl: 'https://open.spotify.com/track/2HHtWyy5CgaQbC7XSoOb0e', mood: 'Energetic' },
    { id: 'e2', name: 'Lose Yourself', artist: 'Eminem', albumArt: energeticImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', externalUrl: 'https://open.spotify.com/track/5Z01UMMf7V1o0MzF86s6WJ', mood: 'Energetic' },
    { id: 'e3', name: 'Stronger', artist: 'Kanye West', albumArt: energeticImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', externalUrl: 'https://open.spotify.com/track/0vFabeTqtOtj918sjc5vYo', mood: 'Energetic' },
    { id: 'e4', name: 'Can\'t Hold Us', artist: 'Macklemore & Ryan Lewis', albumArt: energeticImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', externalUrl: 'https://open.spotify.com/track/4EWCNWgDS8707fNSZ1oaA5', mood: 'Energetic' },
    { id: 'e5', name: 'Thunderstruck', artist: 'AC/DC', albumArt: energeticImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3', externalUrl: 'https://open.spotify.com/track/57bgtoPSgt236HzfBOd8kj', mood: 'Energetic' },
    { id: 'e6', name: 'Pump It Up', artist: 'Endor', albumArt: energeticImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3', externalUrl: 'https://open.spotify.com/track/09mEuiZp7vqyofmgHzU9nj', mood: 'Energetic' },

    // --- ROMANTIC ---
    { id: 'r1', name: 'Perfect', artist: 'Ed Sheeran', albumArt: romanticImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', externalUrl: 'https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v', mood: 'Romantic' },
    { id: 'r2', name: 'All of Me', artist: 'John Legend', albumArt: romanticImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3', externalUrl: 'https://open.spotify.com/track/3U4isOIWM3VvDubwSI3y7a', mood: 'Romantic' },
    { id: 'r3', name: 'Make You Feel My Love', artist: 'Adele', albumArt: romanticImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3', externalUrl: 'https://open.spotify.com/track/2mu0DzMFlnLMzQW6jB3h6t', mood: 'Romantic' },
    { id: 'r4', name: 'Just the Way You Are', artist: 'Bruno Mars', albumArt: romanticImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3', externalUrl: 'https://open.spotify.com/track/7BqBn9nzAq8spo5e7cZ0dJ', mood: 'Romantic' },
    { id: 'r5', name: 'A Thousand Years', artist: 'Christina Perri', albumArt: romanticImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3', externalUrl: 'https://open.spotify.com/track/6lanRgr6wXibZr8KgzXxBl', mood: 'Romantic' },
    { id: 'r6', name: 'Say You Won\'t Let Go', artist: 'James Arthur', albumArt: romanticImage, previewUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3', externalUrl: 'https://open.spotify.com/track/5uCax9HTNlzGybSLQvX9fq', mood: 'Romantic' },
];

const seedDB = async () => {
    try {
        await Song.deleteMany(); // Clear existing
        await Song.insertMany(sampleSongs);

        // Seed Admin User
        const adminEmail = 'admin@moodify.com';
        const adminExists = await User.findOne({ email: adminEmail });
        if (!adminExists) {
            await User.create({
                name: 'Admin User',
                email: adminEmail,
                password: 'adminpassword', // This will be hashed by pre-save hook
                isAdmin: true
            });
            console.log('Admin User Seeded!');
        }

        console.log('Database Seeded Successfully!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();
