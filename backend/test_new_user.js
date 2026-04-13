const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const test = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const email = `test_${Date.now()}@example.com`;
        const pw = 'password123';
        console.log(`Creating user with email: ${email}`);
        
        const user = await User.create({ name: 'Test User', email, password: pw });
        console.log('User created:', user.email);
        console.log('Hashed Password in DB:', user.password);
        
        const isMatch = await user.matchPassword(pw);
        console.log('Password comparison match:', isMatch);
        
        await User.deleteOne({ _id: user._id });
        console.log('Test user cleaned up.');
        process.exit(0);
    } catch (err) {
        console.error('Test failed:', err);
        process.exit(1);
    }
};

test();
