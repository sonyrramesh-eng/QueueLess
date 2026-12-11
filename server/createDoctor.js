
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline");

const Doctor = require("./models/Doctor");
const User = require("./models/User");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function main() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await User.init();

    const doctors = await Doctor.find()
      .sort({ name: 1 });

    if (!doctors.length) {
      console.log("No doctor profiles found.");
      return;
    }

    console.log("\nAVAILABLE DOCTOR PROFILES\n");

    doctors.forEach((doctor, index) => {
      console.log(
        `${index + 1}. ${doctor.name} - ${doctor.department}`
      );
    });

    const choice = Number(
      await ask("\nSelect doctor number: ")
    );

    const doctor = doctors[choice - 1];

    if (!doctor) {
      throw new Error("Invalid doctor selection");
    }

    const existing = await User.findOne({
      doctorId: doctor._id,
      role: "doctor",
    });

    if (existing) {
      throw new Error(
        "This doctor already has a login account"
      );
    }

    const email = (
      await ask("Doctor email: ")
    ).trim().toLowerCase();

    const phone = (
      await ask("Doctor phone number: ")
    ).trim();

    const password = await ask(
      "Create password (visible while typing): "
    );

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Invalid email address");
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      throw new Error("Enter a valid 10-digit phone number");
    }

    if (
      password.length < 8 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      throw new Error("Invalid password length");
    }

    if (await User.findOne({ email })) {
      throw new Error("Email already registered");
    }

    const hashedPassword = await bcrypt.hash(
      password,
      12
    );

    await User.create({
      name: doctor.name,
      email,
      phone,
      password: hashedPassword,
      role: "doctor",
      doctorId: doctor._id,
      isActive: true,
    });

    console.log("\nDoctor account created successfully!");
    console.log("Doctor:", doctor.name);
    console.log("Department:", doctor.department);
    console.log("Login email:", email);
    console.log("Role: doctor");

  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;

  } finally {
    rl.close();
    await mongoose.disconnect();
  }
}

main();
