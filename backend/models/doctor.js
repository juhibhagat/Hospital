const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  specialization: {
    type: String,
    required: true,
  },
  qualification: {
    type: String,
    required: true,
  },
  experience: {
    type: Number, // years
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    unique: true,
  },
  hospital: {
    type: String,
    required: true,
  },
  address: {
    type: String,
  },
  consultationFee: {
    type: Number,
  },
  availableDays: {
    type: [String], // ["Monday", "Tuesday", "Friday"]
  },
  availableTime: {
    type: String, // "10:00 AM - 5:00 PM"
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Doctor", doctorSchema);


