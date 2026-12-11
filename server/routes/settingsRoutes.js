
const express = require("express");
const bcrypt = require("bcryptjs");

const User = require("../models/User");
const HospitalSettings = require("../models/HospitalSettings");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.use(protect, authorize("admin"));

async function getSettings() {
  return HospitalSettings.findOneAndUpdate(
    { key: "default" },
    { $setOnInsert: { key: "default" } },
    {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    }
  );
}

// GET SETTINGS
router.get("/", async (req, res) => {
  try {
    const settings = await getSettings();

    res.json({
      success: true,
      settings,
      profile: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        phone: req.user.phone,
        role: req.user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to load settings",
    });
  }
});

// UPDATE ADMIN PROFILE
router.patch("/profile", async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      name.length > 100 ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof phone !== "string" ||
      !/^[0-9]{10}$/.test(phone.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter valid profile details",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        $set: {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
        },
      },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(error.code === 11000 ? 409 : 500).json({
      success: false,
      message:
        error.code === 11000
          ? "Email is already registered"
          : "Unable to update profile",
    });
  }
});

// UPDATE HOSPITAL SETTINGS
router.patch("/hospital", async (req, res) => {
  try {
    const fields = [
      "hospitalName",
      "address",
      "phone",
      "email",
      "openingTime",
      "closingTime",
    ];

    const updates = {};

    for (const field of fields) {
      if (typeof req.body[field] !== "string") {
        return res.status(400).json({
          success: false,
          message: "Invalid hospital information",
        });
      }

      updates[field] = req.body[field].trim();
    }

    if (
      !updates.hospitalName ||
      !updates.address ||
      !/^[0-9]{10}$/.test(updates.phone) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updates.email) ||
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(updates.openingTime) ||
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(updates.closingTime)
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter valid hospital details",
      });
    }

    const settings = await getSettings();

    Object.assign(settings, updates);
    await settings.save();

    res.json({
      success: true,
      message: "Hospital information saved",
      settings,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Unable to save hospital information",
    });
  }
});

// UPDATE QUEUE PREFERENCES
router.patch("/queue", async (req, res) => {
  try {
    const consultationDuration =
      Number(req.body.consultationDuration);

    const refreshInterval =
      Number(req.body.refreshInterval);

    if (
      !Number.isInteger(consultationDuration) ||
      consultationDuration < 1 ||
      consultationDuration > 120 ||
      ![5, 10, 15, 30, 60].includes(refreshInterval)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid queue preferences",
      });
    }

    const settings = await getSettings();

    settings.consultationDuration = consultationDuration;
    settings.refreshInterval = refreshInterval;

    await settings.save();

    res.json({
      success: true,
      message: "Queue preferences saved",
      settings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to update queue preferences",
    });
  }
});

// UPDATE NOTIFICATION PREFERENCES
router.patch("/notifications", async (req, res) => {
  try {
    const fields = [
      "newBooking",
      "queueUpdates",
      "cancellations",
      "dailyReport",
    ];

    const notifications = {};

    for (const field of fields) {
      if (typeof req.body[field] !== "boolean") {
        return res.status(400).json({
          success: false,
          message: "Invalid notification preferences",
        });
      }

      notifications[field] = req.body[field];
    }

    const settings = await getSettings();

    settings.notifications = notifications;
    await settings.save();

    res.json({
      success: true,
      message: "Notification preferences saved",
      settings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to save preferences",
    });
  }
});

// CHANGE PASSWORD
router.patch("/password", async (req, res) => {
  try {
    const {
      currentPassword,
      newPassword,
      confirmPassword,
    } = req.body;

    if (
      typeof currentPassword !== "string" ||
      typeof newPassword !== "string" ||
      newPassword.length < 8 ||
      Buffer.byteLength(newPassword, "utf8") > 72
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid password of at least 8 characters",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    const user = await User.findById(
      req.user._id
    ).select("+password");

    if (
      !user ||
      !(await bcrypt.compare(currentPassword, user.password))
    ) {
      return res.status(400).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    if (await bcrypt.compare(newPassword, user.password)) {
      return res.status(400).json({
        success: false,
        message: "Choose a different password",
      });
    }

    user.password = await bcrypt.hash(newPassword, 12);

    await user.save();

    res.json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to change password",
    });
  }
});

module.exports = router;
