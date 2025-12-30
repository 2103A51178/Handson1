const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const courseRoutes = require('./routes/courseRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// ✅ CONNECT TO courseDB
mongoose
  .connect('mongodb://localhost:27017/courseDB')
  .then(() => console.log('MongoDB Connected to courseDB'))
  .catch(err => console.log(err));

app.use('/api/courses', courseRoutes);

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
