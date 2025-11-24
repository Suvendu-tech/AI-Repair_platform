const mongoose = require('mongoose');

const technicianSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    services: [{ type: String }], // e.g. ["fan", "mobile"]
    baseCharge: { type: Number, default: 0 },
    pincode: { type: String },
    experience: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Technician', technicianSchema);