// models/DuesLog.js
const mongoose = require("mongoose");

const DuesLogSchema = new mongoose.Schema(
  {
    grNumber: { type: String, required: true },
    actionBy: { type: String, required: true }, // admin’s user ID
    section: { type: String, required: true }, // e.g. "all"
    previousStatus: { type: String }, // JSON string of old state
    newStatus: { type: String }, // e.g. "complete"
    timestamp: { type: Date, default: Date.now },
  },
  { strict: true }
);

module.exports = mongoose.model("DuesLog", DuesLogSchema);
