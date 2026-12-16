// Local development server
require('dotenv').config();
const app = require('./app');
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API chal raha hai: http://localhost:${PORT}`));
