const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({
        msg: "User not found"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        msg: "Invalid credentials"
      });
    }

    return res.status(200).json({
      msg: "Login successful"
    });

  } catch (error) {
    return res.status(500).json({
      msg: "Server error"
    });
  }
};
