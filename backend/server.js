// start server
require('dotenv').config();

const app = require('./src/app');
const connectDB = require('./src/db/db');

(async function start() {
  try {
    await connectDB();
    app.listen(3000, () => {
      console.log('Server is running on port 3000');
    });
  } catch (err) {
    console.error('Failed to start server due to DB connection error:', err.message || err);
    process.exit(1);
  }
})();