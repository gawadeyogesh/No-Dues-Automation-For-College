const mongoose = require('mongoose');

const AdminSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  username: { type: String, unique: true },
  passwordHash: String,
  dept: String,
}, { timestamps: true });

module.exports = mongoose.model('Admin', AdminSchema);
