// In-memory user storage
let users = [];

// Helper to generate token
const generateToken = () => Math.random().toString(36).substr(2);

const register = (req, res) => {
  const { fullName, email, mobile, password, serologyStatus, dialysisFrequency } = req.body;

  if (!email || !password || !fullName) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  // Check existing
  const exists = users.find(u => u.email === email);
  if (exists) {
    return res.status(400).json({ error: "User already exists" });
  }

  const newUser = {
    id: users.length + 1,
    fullName,
    email,
    mobile,
    password, // In real app, hash this!
    serology: serologyStatus || "NEGATIVE",
    dialysisFrequency
  };

  users.push(newUser);

  res.status(201).json({ message: "Registration successful", user: newUser });
};

const login = (req, res) => {
  // Support both old phn_number login and new email/password login
  const { email, password, phn_number, otp } = req.body;

  // Legacy/Demo OTP Flow
  if (phn_number && otp) {
    if (otp === '123456') {
      return res.json({ message: 'Login successful (demo)', token: 'demo-token', user: { phn_number, name: "Demo User", serology: "NEGATIVE" } });
    }
    return res.status(401).json({ error: 'Invalid OTP' });
  }

  // Standard Email/Pass Flow
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = generateToken();

  // Return user info excluding password
  const { password: _, ...userInfo } = user;

  res.json({
    message: "Login successful",
    token,
    user: userInfo
  });
};

const getOTP = (req, res) => {
  const { phn_number } = req.body;
  if (!phn_number) return res.status(400).json({ message: 'phn_number required' });
  return res.json({ message: 'OTP sent (demo)', otp: '123456' });
};

// Debug: View all users
const getAllUsers = (req, res) => {
  res.json(users);
};

module.exports = { register, login, getOTP, getAllUsers };
