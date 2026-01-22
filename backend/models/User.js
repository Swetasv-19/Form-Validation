const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  username: { type: String, unique: true, required: true },
  dob: String,
  phone: String,
  gender: String,
  password: String
});

module.exports = mongoose.model("User", userSchema);
