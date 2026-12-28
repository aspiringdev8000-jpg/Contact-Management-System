const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

const { errorHandler } = require('./middleware/errorHandler');

dotenv.config();

connectDB();
const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());

app.use('/', require('./routes/contactRoutes'));
app.use('/api/contacts', require('./routes/contactRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});