const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

async function resetPassword() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const newPassword = process.env.RESET_ADMIN_PASSWORD;
    if (!newPassword || newPassword.length < 8) {
  throw new Error("Please provide a valid new password.");
}
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    const user = await User.findOneAndUpdate(
      {
        email: "sonyrramesh@gmail.com",
        role: "admin",
      },
      { password: hashedPassword },
      { new: true }
    );

    if (!user) {
      console.log("Admin account not found.");
    } else {
      console.log("Admin password updated successfully.");
    }
  } catch (error) {
    console.log(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

resetPassword();