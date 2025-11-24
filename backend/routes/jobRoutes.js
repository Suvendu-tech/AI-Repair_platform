const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { createJob, getUserJobs } = require('../controllers/jobController');

// Create job with image upload + AI analysis
router.post('/', protect, upload.single('image'), createJob);

// Get jobs for logged-in user
router.get('/my', protect, getUserJobs);

module.exports = router;