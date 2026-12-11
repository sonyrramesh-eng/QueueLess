
const mongoose = require("mongoose");

const tokenSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      index: true,
    },

    patientName: {
      type: String,
      required: true,
      trim: true,
    },

    phoneNumber: {
      type: String,
      required: true,
      trim: true,
    },

    department: {
      type: String,
      required: true,
    },

    visitType: {
      type: String,
      required: true,
    },

    tokenNumber: {
      type: Number,
      required: true,
    },

    queueDay: {
      type: String,
    },

    status: {
      type: String,
      enum: [
        "Waiting",
        "Serving",
        "Completed",
        "Cancelled",
      ],
      default: "Waiting",
    },

    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      default: null,
    },

    doctorName: {
      type: String,
      default: "",
    },

    consultationRoom: {
      type: String,
      default: "",
    },

    calledAt: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },

    bookingDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

tokenSchema.index(
  { department: 1, queueDay: 1, tokenNumber: 1 },
  {
    unique: true,
    partialFilterExpression: {
      queueDay: { $type: "string" },
    },
  }
);

// Prevent two active consultations
// in the same department.
tokenSchema.index(
  { department: 1 },
  {
    unique: true,
    partialFilterExpression: {
      status: "Serving",
    },
    name: "one_active_consultation_per_department",
  }
);

module.exports = mongoose.model("Token", tokenSchema);
