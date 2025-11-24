const Job = require('../models/Job');
const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const createJob = async (req, res) => {
  try {
    const { deviceType } = req.body;

    if (!deviceType) {
      return res.status(400).json({ message: 'deviceType is required' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'Image file is required' });
    }

    const imagePath = req.file.path;

    // Prepare form-data to send to AI service
    const form = new FormData();
    form.append('file', fs.createReadStream(path.resolve(imagePath)));
    form.append('deviceType', deviceType);

    // Call AI service
    const aiResponse = await axios.post(
      process.env.AI_SERVICE_URL,
      form,
      {
        headers: form.getHeaders(),
      }
    );

    const { issue, severity, priceRange } = aiResponse.data;

    // Create Job in DB
    const job = await Job.create({
      user: req.user.id,
      deviceType,
      imageUrl: '/uploads/${path.basename(imagePath)}',
      aiResult: { issue, severity, priceRange },
      status: 'pending',
    });

    return res.status(201).json({
      message: 'Job created successfully',
      job,
    });
  } catch (error) {
    console.error('Error creating job:', error.message);
    return res.status(500).json({ message: 'Server error in job creation' });
  }
};

const getUserJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    console.error('Error fetching user jobs:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createJob,
  getUserJobs,
};