
const express = require("express");
const mongoose = require("mongoose");

const Doctor = require("../models/Doctor");
const Token = require("../models/Token");

const { authorize } = require("../middleware/auth");

const router = express.Router();

router.use(authorize("doctor"));

const prefixes = {
  "General Consultation": "G",
  Cardiology: "C",
  Dermatology: "D",
  Orthopaedics: "O",
  Neurology: "N",
  Pediatrics: "P",
};

function currentDay() {
  return new Date(Date.now() + 330 * 60000)
    .toISOString()
    .slice(0, 10);
}

function dayRange() {
  const start = new Date(
    `${currentDay()}T00:00:00+05:30`
  );

  return {
    $gte: start,
    $lt: new Date(start.getTime() + 86400000),
  };
}

function todayFilter() {
  return {
    $or: [
      { queueDay: currentDay() },
      { bookingDate: dayRange() },
    ],
  };
}

function formatToken(token) {
  const data = token.toObject
    ? token.toObject()
    : token;

  return {
    _id: data._id,
    patientName: data.patientName,
    department: data.department,
    visitType: data.visitType,
    tokenNumber: data.tokenNumber,

    tokenLabel:
      `${prefixes[data.department] || "T"}-${data.tokenNumber}`,

    status: data.status,
    doctorId: data.doctorId,
    doctorName: data.doctorName,
    consultationRoom: data.consultationRoom,
    calledAt: data.calledAt,
    completedAt: data.completedAt,
    bookingDate: data.bookingDate,
  };
}

// VERIFY DOCTOR PROFILE

router.use(async (req, res, next) => {
  try {
    if (!req.user.doctorId) {
      return res.status(403).json({
        success: false,
        message: "Doctor account is not linked to a doctor profile",
      });
    }

    const doctor = await Doctor.findById(
      req.user.doctorId
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor profile not found",
      });
    }

    req.doctor = doctor;

    next();

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Unable to verify doctor profile",
    });
  }
});

// DOCTOR DASHBOARD

router.get("/dashboard", async (req, res) => {
  try {
    const doctor = req.doctor;

    // All bookings belonging to the doctor's department.

    const allTokens = await Token.find({
      department: doctor.department,
    })
      .sort({ bookingDate: -1, tokenNumber: 1 })
      .lean();

    // Today's bookings.

    const todayTokens = await Token.find({
      department: doctor.department,
      ...todayFilter(),
    })
      .sort({ tokenNumber: 1 })
      .lean();

    // Include active consultations from previous dates.

    const active = await Token.findOne({
      department: doctor.department,
      status: "Serving",
    }).lean();

    const currentPatient =
      active &&
      String(active.doctorId) === String(doctor._id)
        ? active
        : null;

    const waitingPatients = todayTokens.filter(
      (token) => token.status === "Waiting"
    );

    const completedPatients = allTokens.filter(
      (token) =>
        token.status === "Completed" &&
        String(token.doctorId) === String(doctor._id)
    );

    const completedToday = todayTokens.filter(
      (token) =>
        token.status === "Completed" &&
        String(token.doctorId) === String(doctor._id)
    );

    const previousWaiting = allTokens.filter(
      (token) =>
        token.status === "Waiting" &&
        !todayTokens.some(
          (today) =>
            String(today._id) === String(token._id)
        )
    );

    const availability = currentPatient
      ? "Consulting"
      : doctor.availability === "Consulting"
        ? "Available"
        : doctor.availability;

    res.json({
      success: true,

      date: currentDay(),

      doctor: {
        id: doctor._id,
        name: doctor.name,
        department: doctor.department,
        qualification: doctor.qualification,
        room: doctor.room,
        workingHours: doctor.workingHours,
        experience: doctor.experience,
        availability,
      },

      stats: {
        total: allTokens.length,
        today: todayTokens.length,
        waiting: waitingPatients.length,
        serving: active ? 1 : 0,
        completed: completedToday.length,
        previousWaiting: previousWaiting.length,
      },

      departmentBusy: Boolean(active),

      currentPatient: currentPatient
        ? formatToken(currentPatient)
        : null,

      waitingPatients:
        waitingPatients.map(formatToken),

      completedPatients:
        completedPatients.map(formatToken),

      allPatients:
        allTokens.map(formatToken),

      previousWaiting:
        previousWaiting.map(formatToken),
    });

  } catch (error) {
    console.error("Doctor dashboard error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load doctor dashboard",
    });
  }
});

// UPDATE DOCTOR AVAILABILITY

router.patch("/availability", async (req, res) => {
  try {
    const { availability } = req.body;

    const allowed = [
      "Available",
      "Not Available",
      "On Leave",
    ];

    if (!allowed.includes(availability)) {
      return res.status(400).json({
        success: false,
        message: "Invalid availability status",
      });
    }

    const active = await Token.exists({
      doctorId: req.doctor._id,
      status: "Serving",
    });

    if (active) {
      return res.status(409).json({
        success: false,
        message: "Complete the current consultation first",
      });
    }

    const doctor = await Doctor.findByIdAndUpdate(
      req.doctor._id,
      { $set: { availability } },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    res.json({
      success: true,
      message: `Availability changed to ${availability}`,
      availability: doctor.availability,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Unable to update availability",
    });
  }
});

// CALL NEXT PATIENT

router.post("/call-next", async (req, res) => {
  let reserved = false;
  let claimed = false;

  try {
    const doctor = req.doctor;

    const active = await Token.exists({
      department: doctor.department,
      status: "Serving",
    });

    if (active) {
      return res.status(409).json({
        success: false,
        message: "An active consultation must be completed first",
      });
    }

    // Atomically reserve the available doctor.

    const reservation = await Doctor.findOneAndUpdate(
      {
        _id: doctor._id,
        availability: {
          $in: ["Available", "Consulting"],
        },
      },
      {
        $set: { availability: "Consulting" },
      },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!reservation) {
      return res.status(409).json({
        success: false,
        message: "You are currently unavailable",
      });
    }

    reserved = true;

    const token = await Token.findOneAndUpdate(
      {
        department: doctor.department,
        status: "Waiting",
        ...todayFilter(),
      },
      {
        $set: {
          status: "Serving",
          doctorId: doctor._id,
          doctorName: doctor.name,
          consultationRoom: doctor.room || "",
          calledAt: new Date(),
        },
      },
      {
        sort: { tokenNumber: 1 },
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!token) {
      return res.status(404).json({
        success: false,
        message: "No waiting patients for today",
      });
    }

    claimed = true;

    res.json({
      success: true,
      message: "Next patient called successfully",
      token: formatToken(token),
    });

  } catch (error) {
    console.error(error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Another consultation is already active",
      });
    }

    res.status(500).json({
      success: false,
      message: "Unable to call next patient",
    });

  } finally {
    if (reserved && !claimed) {
      try {
        const active = await Token.exists({
          doctorId: req.doctor._id,
          status: "Serving",
        });

        if (!active) {
          await Doctor.updateOne(
            {
              _id: req.doctor._id,
              availability: "Consulting",
            },
            {
              $set: { availability: "Available" },
            }
          );
        }
      } catch (error) {
        console.error(error);
      }
    }
  }
});

// COMPLETE CONSULTATION

router.patch("/:id/complete", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid token ID",
      });
    }

    const token = await Token.findOneAndUpdate(
      {
        _id: req.params.id,
        department: req.doctor.department,
        doctorId: req.doctor._id,
        status: "Serving",
      },
      {
        $set: {
          status: "Completed",
          completedAt: new Date(),
        },
      },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!token) {
      return res.status(409).json({
        success: false,
        message: "Active consultation not found",
      });
    }

    await Doctor.updateOne(
      {
        _id: req.doctor._id,
        availability: "Consulting",
      },
      {
        $set: { availability: "Available" },
      }
    );

    res.json({
      success: true,
      message: "Consultation completed successfully",
      token: formatToken(token),
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Unable to complete consultation",
    });
  }
});

// RECALL PATIENT

router.post("/:id/recall", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid token ID",
      });
    }

    const token = await Token.findOneAndUpdate(
      {
        _id: req.params.id,
        department: req.doctor.department,
        doctorId: req.doctor._id,
        status: "Serving",
      },
      {
        $set: { calledAt: new Date() },
      },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!token) {
      return res.status(404).json({
        success: false,
        message: "Active patient not found",
      });
    }

    res.json({
      success: true,
      message: "Patient recalled successfully",
      token: formatToken(token),
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Unable to recall patient",
    });
  }
});

module.exports = router;
