
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function createAdmin() {
  try {
    const password = process.env.ADMIN_PASSWORD;

    if (!password || password.length < 12 ||
        Buffer.byteLength(password, "utf8") > 72) {
      throw new Error(
        "Set ADMIN_PASSWORD to a strong password of at least 12 characters"
      );
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");

    const email = "nireekshanireebs21@gmail.com";

    const existingAdmin = await User.findOne({ email });

    if (existingAdmin) {
      console.log("An account with this email already exists");
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await User.create({
      name: "Hospital Administrator",
      email,
      phone: "0000000000",
      password: hashedPassword,
      role: "admin",
    });

    console.log("Hospital admin created successfully!");
    console.log("Email:", email);
    console.log("Role: admin");

  } catch (error) {
    console.error("Error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();
