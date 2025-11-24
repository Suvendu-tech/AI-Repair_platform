const authRoutes = require('./routes/authRoutes'); // after you create it
const jobRoutes = require('./routes/jobRoutes');
const technicianRoutes = require('./routes/technicianRoutes'); // later

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const path = require('path');

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
// app.use('/api/technicians', technicianRoutes); // later
app.use(cors());
app.use(express.json());

// Static folder for images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/technicians', require('./routes/technicianRoutes'));
app.use('/api/jobs', require('./routes/jobRoutes'));
app.get('/', (req, res) => {
  res.send('API is running...');
});

// TODO: add auth, technician, job routes here
// app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/technicians', require('./routes/technicianRoutes'));
// app.use('/api/jobs', require('./routes/jobRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server running on port ${PORT}'));