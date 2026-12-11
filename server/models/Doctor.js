
const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    department: {
      type: String,
      required: true,
      enum: [
        "General Consultation",
        "Cardiology",
        "Dermatology",
        "Orthopaedics",
        "Neurology",
        "Pediatrics",
      ],
    },

    qualification: {
      type: String,
      trim: true,
    },

    experience: {
      type: Number,
      min: 0,
      default: 0,
    },

    phone: String,

    room: String,

    workingHours: String,

    consultationFee: {
      type: Number,
      min: 0,
      default: 0,
    },

    availability: {
      type: String,
      enum: [
        "Available",
        "Consulting",
        "Not Available",
        "On Leave",
      ],
      default: "Available",
    },
  },

  { timestamps: true }
);

module.exports = mongoose.model(
  "Doctor",
  doctorSchema
);
