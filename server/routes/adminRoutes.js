
const express = require("express");
const mongoose = require("mongoose");

const User = require("../models/User");
const Token = require("../models/Token");
const Doctor = require("../models/Doctor");
const HospitalSettings = require("../models/HospitalSettings");

const router = express.Router();

const departments = [
  "General Consultation",
  "Cardiology",
  "Dermatology",
  "Orthopaedics",
  "Neurology",
  "Pediatrics",
];

const prefixes = {
  "General Consultation": "G",
  Cardiology: "C",
  Dermatology: "D",
  Orthopaedics: "O",
  Neurology: "N",
  Pediatrics: "P",
};

// CURRENT DATE IN INDIA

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

// ADMIN DASHBOARD DATA

router.get("/dashboard", async (req, res) => {
  try {

    // LOAD HOSPITAL SETTINGS

    const hospitalSettings =
      await HospitalSettings.findOne({
        key: "default",
      }).lean();

    const consultationDuration =
      hospitalSettings?.consultationDuration ?? 4;

    const refreshInterval =
      hospitalSettings?.refreshInterval ?? 5;

    // LOAD PATIENTS, BOOKINGS AND DOCTORS

    const [patients, bookings, todayTokens, doctors] =
      await Promise.all([
        User.find({ role: "patient" })
          .select("name email phone createdAt isActive")
          .sort({ createdAt: -1 })
          .lean(),

        Token.find()
          .sort({ bookingDate: -1 })
          .lean(),

        Token.find({
          bookingDate: dayRange(),
        })
          .sort({ tokenNumber: 1 })
          .lean(),

        Doctor.find()
          .sort({ name: 1 })
          .lean(),
      ]);

    const todayIds = new Set(
      todayTokens.map((t) => String(t._id))
    );

    // CALCULATE APPOINTMENTS AND WAITING TIME

    const appointments = bookings.map((token) => {
      const isToday = todayIds.has(
        String(token._id)
      );

      const peopleAhead =
        isToday && token.status === "Waiting"
          ? todayTokens.filter(
              (item) =>
                item.department === token.department &&
                item.tokenNumber < token.tokenNumber &&
                ["Waiting", "Serving"].includes(
                  item.status
                )
            ).length
          : null;

      return {
        ...token,

        tokenLabel:
          `${prefixes[token.department] || "T"}-${token.tokenNumber}`,

        isToday,

        peopleAhead,

        estimatedWait:
          peopleAhead === null
            ? null
            : peopleAhead * consultationDuration,
      };
    });

    // PATIENT DETAILS AND APPOINTMENT HISTORY

    const patientDetails = patients.map((patient) => {
      const patientBookings = appointments.filter(
        (token) =>
          String(token.userId) === String(patient._id)
      );

      return {
        ...patient,
        totalBookings: patientBookings.length,
        appointments: patientBookings,
      };
    });

    // WAITING PATIENTS

    const waiting = appointments.filter(
      (t) => t.isToday && t.status === "Waiting"
    );

    // AVERAGE ESTIMATED WAITING TIME

    const averageWait = waiting.length
      ? Math.round(
          waiting.reduce(
            (sum, t) => sum + t.estimatedWait,
            0
          ) / waiting.length
        )
      : 0;

    // DEPARTMENT STATISTICS

    const departmentStats = departments.map((name) => {
      const tokens = todayTokens.filter(
        (t) => t.department === name
      );

      return {
        name,

        total: tokens.length,

        waiting: tokens.filter(
          (t) => t.status === "Waiting"
        ).length,

        serving: tokens.filter(
          (t) => t.status === "Serving"
        ).length,

        completed: tokens.filter(
          (t) => t.status === "Completed"
        ).length,

        cancelled: tokens.filter(
          (t) => t.status === "Cancelled"
        ).length,

        doctors: doctors.filter(
          (d) => d.department === name
        ).length,
      };
    });

    // SEND DASHBOARD RESPONSE

    res.json({
      success: true,

      stats: {
        totalPatients: patients.length,

        todayAppointments: todayTokens.length,

        waitingPatients: waiting.length,

        servingPatients: todayTokens.filter(
          (t) => t.status === "Serving"
        ).length,

        completedVisits: todayTokens.filter(
          (t) => t.status === "Completed"
        ).length,

        cancelledVisits: todayTokens.filter(
          (t) => t.status === "Cancelled"
        ).length,

        totalDoctors: doctors.length,

        availableDoctors: doctors.filter(
          (d) => d.availability === "Available"
        ).length,

        averageWait,
      },

      patients: patientDetails,

      appointments,

      doctors,

      departments: departmentStats,

      settings: {
        consultationDuration,
        refreshInterval,
      },
    });

  } catch (error) {

    console.error(
      "Admin dashboard error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Unable to load admin dashboard",
    });
  }
});

// ALLOWED DOCTOR FIELDS

function doctorFields(body) {
  const fields = [
    "name",
    "department",
    "qualification",
    "experience",
    "phone",
    "room",
    "workingHours",
    "consultationFee",
    "availability",
  ];

  return Object.fromEntries(
    fields
      .filter((key) => body[key] !== undefined)
      .map((key) => [key, body[key]])
  );
}

// ADD DOCTOR

router.post("/doctors", async (req, res) => {
  try {
    const doctor = await Doctor.create(
      doctorFields(req.body)
    );

    res.status(201).json({
      success: true,
      message: "Doctor added successfully",
      doctor,
    });

  } catch (error) {

    console.error("Add doctor error:", error);

    res.status(400).json({
      success: false,
      message: "Invalid doctor details",
    });
  }
});

// UPDATE DOCTOR

router.patch("/doctors/:id", async (req, res) => {
  try {

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid doctor ID",
      });
    }

    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      {
        $set: doctorFields(req.body),
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    res.json({
      success: true,
      message: "Doctor updated successfully",
      doctor,
    });

  } catch (error) {

    console.error("Update doctor error:", error);

    res.status(400).json({
      success: false,
      message: "Unable to update doctor",
    });
  }
});

module.exports = router;
