const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const Admin   = require('../models/Admin');
const Student = require('../models/Student');

exports.login = async (req, res) => {
  const { grNumber, password } = req.body;
  let user, role;

  // Try Student
  user = await Student.findOne({ grNumber });
  role = 'student';

  // Fallback to Admin by username
  if (!user) {
    user = await Admin.findOne({ username: grNumber });
    role = 'admin';
  }

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { id: user._id, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  const payload = {
    token,
    name: user.name,
    grNumber: role === 'student' ? user.grNumber : user.username,
    role
  };

  if (role === 'student') {
    payload.department = user.department;
    payload.mahadbtId  = user.mahadbtId;
  }

  res.json(payload);
};

exports.getMe = async (req, res) => {
  const { id, role } = req.user;
  const Model = role === 'student' ? Student : Admin;
  const user = await Model.findById(id).select('-passwordHash');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};

exports.forgotPassword = (req, res) => {
  // Stub: email logic here
  console.log('Forgot password for:', req.body.email);
  res.json({ message: 'If that email exists, a reset link has been sent.' });
};
