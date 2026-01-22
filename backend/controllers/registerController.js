const User = require("../models/User");
const bcrypt = require("bcryptjs");

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;

exports.register = async (req, res) => {
  const {
    name,
    username,
    email,
    dob,
    phone,
    gender,
    password,
    confirmPassword
  } = req.body;

  if (password !== confirmPassword) {
    return res.status(400).json({
      msg: "Passwords do not match"
    });
  }

  if (!passwordRegex.test(password)) {
    return res.status(400).json({
      msg: "Password must contain uppercase, lowercase, number, special character and be at least 8 characters long"
    });
  }

  try {
    const existingUser = await User.findOne({
  $or: [{ username }, { email }]
});
if (existingUser) {
  return res.status(400).json({
    msg: "🚫 Email or username already registered"
  });
}

    await User.create({
      name,
      username,
      email,
      dob,
      phone,
      gender,
      password: hashedPassword
    });

    return res.status(201).json({
      msg: "User Registered Successfully"
    });

  } catch (error) {
    return res.status(400).json({
      msg: "User already exists"
    });
  }
};
