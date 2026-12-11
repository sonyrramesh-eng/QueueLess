const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      unique: true,
      default: "default",
    },
    hospitalName: {
      type: String,
      default: "",
      maxlength: 150,
    },
    address: {
      type: String,
      default: "",
      maxlength: 500,
    },
    phone: {
      type: String,
      default: "",
    },
    email: {
      type: String,
      default: "",
    },
    openingTime: {
      type: String,
      default: "09:00",
    },
    closingTime: {
      type: String,
      default: "18:00",
    },
    consultationDuration: {
      type: Number,
      default: 4,
      min: 1,
      max: 120,
    },
    refreshInterval: {
      type: Number,
      default: 5,
      enum: [5, 10, 15, 30, 60],
    },
    notifications: {
      newBooking: {
        type: Boolean,
        default: true,
      },
      queueUpdates: {
        type: Boolean,
        default: true,
      },
      cancellations: {
        type: Boolean,
        default: true,
      },
      dailyReport: {
        type: Boolean,
        default: false,
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "HospitalSettings",
  settingsSchema
);