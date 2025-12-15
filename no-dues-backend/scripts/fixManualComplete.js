// quick script: scripts/fixManualComplete.js
const mongoose = require('mongoose');
const Student = require('../models/Student');
require('dotenv').config();

async function fix() {
  await mongoose.connect(process.env.MONGO_URI);
  // Set manualComplete=false where missing
  await Student.updateMany(
    { manualComplete: { $exists: false } },
    { $set: { manualComplete: false } }
  );
  console.log('✅ ManualComplete defaults fixed');
  process.exit();
}
fix();
