const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { createJob } = require('../controllers/jobController');

router.post('/', protect, upload.single('image'), createJob);

module.exports = router;
