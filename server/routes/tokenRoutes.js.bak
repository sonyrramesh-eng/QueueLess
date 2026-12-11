
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const HospitalSettings = require("../models/HospitalSettings");
const Token = require("../models/Token");
const User = require("../models/User");
const { authorize } = require("../middleware/auth");

const departments = [
  "General Consultation",
  "Cardiology",
  "Dermatology",
  "Orthopaedics",
  "Neurology",
  "Pediatrics",
];

const activeStatuses = ["Waiting", "Serving"];

function currentDay() {
  return new Date(Date.now() + 330 * 60000)
    .toISOString()
    .slice(0, 10);
}

function dayRange(day) {
  const start = new Date(`${day}T00:00:00+05:30`);
  const end = new Date(start.getTime() + 86400000);

  return { $gte: start, $lt: end };
}

function userId(req) {
  return req.user._id || req.user.id;
}

function tokenLabel(token) {
  const prefixes = {
    "General Consultation": "G",
    Cardiology: "C",
    Dermatology: "D",
    Orthopaedics: "O",
    Neurology: "N",
    Pediatrics: "P",
  };

  return `${prefixes[token.department] || "T"}-${token.tokenNumber}`;
}

// PATIENT TOKEN BOOKING
router.post("/book", authorize("patient"), async (req, res) => {
  try {
    const { department, visitType } = req.body;

    if (
      !departments.includes(department) ||
      !["New Patient", "Follow-up"].includes(visitType)
    ) {
      return res.status(400).json({
        success: false,
        message: "Select a valid department and visit type",
      });
    }

    const patient = await User.findById(userId(req));

    if (!patient) {
      return res.status(401).json({
        success: false,
        message: "Patient account not found",
      });
    }

    const day = currentDay();

    const existing = await Token.findOne({
      userId: patient._id,
      department,
      bookingDate: dayRange(day),
      status: { $in: activeStatuses },
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "You already have an active token in this department",
      });
    }

    let token;

    for (let attempt = 0; attempt < 5; attempt++) {
      const lastToken = await Token.findOne({
        department,
        bookingDate: dayRange(day),
      }).sort({ tokenNumber: -1 });

      try {
        token = await Token.create({
          userId: patient._id,
          patientName: patient.name,
          phoneNumber: patient.phone,
          department,
          visitType,
          queueDay: day,
          tokenNumber: lastToken
            ? lastToken.tokenNumber + 1
            : 1,
        });

        break;
      } catch (error) {
        if (error.code !== 11000) throw error;
      }
    }

    if (!token) {
      return res.status(409).json({
        success: false,
        message: "Please retry your booking",
      });
    }

    res.status(201).json({
      success: true,
      message: "Token booked successfully!",
      token: {
        ...token.toObject(),
        tokenLabel: tokenLabel(token),
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Unable to book token",
    });
  }
});

// PATIENT'S OWN BOOKINGS
router.get("/my", authorize("patient"), async (req, res) => {
  try {
    const tokens = await Token.find({
      userId: userId(req),
    }).sort({ bookingDate: -1 });

    res.json({
      success: true,
      tokens: tokens.map((token) => ({
        ...token.toObject(),
        tokenLabel: tokenLabel(token),
      })),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to retrieve bookings",
    });
  }
});

// LIVE DEPARTMENT QUEUE
router.get("/queue", authorize("patient", "admin"), async (req, res) => {
  try {
    const department = req.query.department;

    if (!departments.includes(department)) {
      return res.status(400).json({
        success: false,
        message: "Select a valid department",
      });
    }

    const tokens = await Token.find({
      department,
      bookingDate: dayRange(currentDay()),
    }).sort({ tokenNumber: 1 });

    const queue = tokens.map((token) => ({
      tokenNumber: token.tokenNumber,
      tokenLabel: tokenLabel(token),
      status: token.status,
      isMine:
        String(token.userId) === String(userId(req)),
    }));

    res.json({
      success: true,
      queue,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to retrieve queue",
    });
  }
});

// ADMIN: VIEW ALL BOOKINGS
router.get("/", authorize("admin"), async (req, res) => {
  try {
    const tokens = await Token.find()
      .sort({ bookingDate: -1 });

    res.json({
      success: true,
      tokens: tokens.map((token) => ({
        ...token.toObject(),
        tokenLabel: tokenLabel(token),
      })),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to retrieve tokens",
    });
  }
});

// ADMIN: UPDATE TOKEN STATUS
router.patch("/:id/status", authorize("admin"), async (req, res) => {
  try {
    const { status } = req.body;

    if (
      !mongoose.isValidObjectId(req.params.id) ||
      !["Serving", "Completed", "Cancelled"].includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid token or status",
      });
    }

    const previousStatuses = {
      Serving: ["Waiting"],
      Completed: ["Serving"],
      Cancelled: ["Waiting", "Serving"],
    };

    const token = await Token.findOneAndUpdate(
      {
        _id: req.params.id,
        status: { $in: previousStatuses[status] },
      },
      { $set: { status } },
      { new: true, runValidators: true }
    );

    if (!token) {
      return res.status(409).json({
        success: false,
        message: "Token not found or invalid status transition",
      });
    }

    res.json({
      success: true,
      message: "Queue updated successfully",
      token,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to update queue",
    });
  }
});


// PATIENT: CANCEL OWN APPOINTMENT
router.patch(
  "/:id/cancel",
  authorize("patient"),
  async (req, res) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid appointment ID",
        });
      }

      const token = await Token.findOneAndUpdate(
        {
          _id: req.params.id,
          userId: userId(req),
          status: "Waiting",
        },
        {
          $set: {
            status: "Cancelled",
          },
        },
        {
          new: true,
          runValidators: true,
        }
      );

      if (!token) {
        return res.status(409).json({
          success: false,
          message:
            "Appointment unavailable or cannot be cancelled",
        });
      }

      res.json({
        success: true,
        message: "Appointment cancelled successfully",
        token,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: "Unable to cancel appointment",
      });
    }
  }
);
router.get(
  "/preferences",
  authorize("patient", "admin"),
  async (req, res) => {
    try {
      const settings = await HospitalSettings.findOne({
        key: "default",
      }).lean();

      res.json({
        success: true,
        consultationDuration:
          settings?.consultationDuration ?? 4,
        refreshInterval:
          settings?.refreshInterval ?? 5,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Unable to load queue preferences",
      });
    }
  }
);
module.exports = router;

