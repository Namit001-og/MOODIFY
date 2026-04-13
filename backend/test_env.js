const dotenv = require('dotenv');
const path = require('path');
dotenv.config();
console.log('CWD:', process.cwd());
console.log('JWT_SECRET from current directory:', process.env.JWT_SECRET);
dotenv.config({ path: path.join(__dirname, '..', '.env') });
console.log('JWT_SECRET from parent directory:', process.env.JWT_SECRET);
