const mongoose = require("mongoose");
const User = require("../models/User");

mongoose.connect("mongodb+srv://admin:ayzin@cluster0.qyjhq.mongodb.net/project-management?retryWrites=true&w=majority");

async function resetPassword() {
  const email = "testadmin@example.com"; // 👈 change this
  const newPassword = "password";   // 👈 new password

  const user = await User.findOne({ email });
  if (!user) {
    console.log("User not found");
    process.exit();
  }

  user.password = newPassword; // bcrypt will hash it automatically
  await user.save();

  console.log("Password reset successfully");
  process.exit();
}

resetPassword();
