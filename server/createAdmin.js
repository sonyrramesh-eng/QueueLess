
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function createAdmin() {
  try {
    const password = process.env.ADMIN_PASSWORD;

    if (
      !password ||
      password.length < 12 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      throw new Error(
        "ADMIN_PASSWORD must be at least 12 characters"
      );
    }

    await mongoose.connect(process.env.MONGO_URI, {
  dbName: "QueueLess",
});

    console.log("Database:", mongoose.connection.name);
    console.log("Host:", mongoose.connection.host);

    const email = "sonyrramesh@gmail.com";

    const hashedPassword = await bcrypt.hash(password, 12);

    const admin = await User.findOneAndUpdate(
      { email },
      {
        $set: {
          name: "Sony R",
          email,
          phone: "0000000000",
          password: hashedPassword,
          role: "admin",
          doctorId: null,
          isActive: true,
        },
      },
      {
        returnDocument: "after",
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    console.log("\nAdmin account created/updated successfully.");
    console.log("Email:", admin.email);
    console.log("Role:", admin.role);

    // VERIFY ACCOUNT DIRECTLY FROM ATLAS

    const check = await User.findOne({
      email: "sonyrramesh@gmail.com",
    })
      .select("name email role isActive")
      .lean();

    console.log("\nDatabase verification:");
    console.log(check);

  } catch (error) {
    console.error("Error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();
