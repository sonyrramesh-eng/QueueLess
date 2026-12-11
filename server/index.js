
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/authRoutes");
const tokenRoutes = require("./routes/tokenRoutes");
const adminRoutes = require("./routes/adminRoutes");
const settingsRoutes = require("./routes/settingsRoutes");
const Token = require("./models/Token");
const doctorRoutes = require("./routes/doctorRoutes");

const {
  protect,
  authorize,
} = require("./middleware/auth");

const app = express();

const clientURL =
  process.env.CLIENT_URL || "http://localhost:5173";

if (
  !process.env.JWT_SECRET ||
  process.env.JWT_SECRET.length < 32
) {
  throw new Error("JWT_SECRET is missing or too short");
}

app.use(
  cors({
    origin: clientURL,
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (
    !["GET", "HEAD", "OPTIONS"].includes(req.method) &&
    origin &&
    origin !== clientURL
  ) {
    return res.status(403).json({
      success: false,
      message: "Origin not allowed",
    });
  }

  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/doctor", protect, authorize("doctor"), doctorRoutes);
app.use("/api/settings", settingsRoutes);

// Individual token routes enforce role permissions
app.use("/api/tokens", protect, tokenRoutes);
app.use(
  "/api/admin",
  protect,
  authorize("admin"),
  adminRoutes
);

app.get("/", (req, res) => {
  res.send("QueueLess Backend is running!");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "QueueLess API is working!",
    database:
      mongoose.connection.readyState === 1
        ? "Connected"
        : "Disconnected",
  });
});

app.get(
  "/api/admin/check",
  protect,
  authorize("admin"),
  (req, res) => {
    res.json({
      success: true,
      message: "Admin access granted",
    });
  }
);

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    await Token.init();

    console.log("MongoDB connected successfully!");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(
        `QueueLess server running on port ${PORT}`
      );
    });
  })
  .catch((error) => {
    console.error(
      "Database initialization failed:",
      error.message
    );

    process.exitCode = 1;
  });

