const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    technician: { type: mongoose.Schema.Types.ObjectId, ref: 'Technician' },
    deviceType: { type: String, required: true }, // fan, mobile, mixer
    imageUrl: { type: String },
    aiResult: {
      issue: String,
      severity: String,
      priceRange: [Number], // [min, max]
    },
    status: {
      type: String,
      enum: ['pending', 'assigned', 'completed'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Job', jobSchema);