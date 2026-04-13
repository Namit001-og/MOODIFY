const axios = require('axios');

const testApi = async () => {
    try {
        console.log('Testing /api/music/Happy...');
        const res = await axios.get('http://localhost:5000/api/music/Happy');
        console.log('Response status:', res.status);
        console.log('Songs count:', res.data.length);
        console.log('First song name:', res.data[0].name);
        process.exit();
    } catch (err) {
        console.error('API Test Error:', err.message);
        if (err.response) {
            console.error('Data:', err.response.data);
            console.error('Status:', err.response.status);
        }
        process.exit(1);
    }
};

testApi();
