const mongoose = require("mongoose");
const User = require("./models/User");

mongoose.connect("mongodb://127.0.0.1:27017/cloudnotes");

async function run() {
  await User.create({
    email: "admin@gmail.com",
    password: "1234",
    role: "admin"
  });

  console.log("User created successfully");
  process.exit();
}

run();