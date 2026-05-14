const bcrypt = require("bcrypt");
const User = require("../models/User");

const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

const validateName = (name) => {
  const regex = /^[a-zA-Z\s]+$/;
  return regex.test(name) && name.trim().length > 0;
};

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

  
  if (!validateName(name)) {
      return res.status(400).json({ message: "Name must contain only letters and spaces." });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ message: "Invalid email format." });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters." });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({ message: "Email already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword
    });

    res.status(201).json({
      message: "Signup successful.",
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: "Server error during signup." });
  }
};

const login = async (req, res) => {
  try {
    
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    req.session.user = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    };
  console.log(req.session.user);
    res.status(200).json({ message: "Login successful.", user: req.session.user });
  } catch (error) {
    res.status(500).json({ message: "Server error during login." });
  }
};

const logout = async (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: "Logout failed." });
    }
    res.clearCookie("connect.sid");
    res.status(200).json({ message: "Logged out successfully." });
  });
};

const sessionUser = async (req, res) => {
  if (!req.session.user) {
    return res.status(200).json({ isAuthenticated: false, user: null });
  }

  return res.status(200).json({ isAuthenticated: true, user: req.session.user });
};

module.exports = { signup, login, logout, sessionUser };
