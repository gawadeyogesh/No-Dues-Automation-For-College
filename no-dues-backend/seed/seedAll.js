// seed/seedAll.js

const fs       = require('fs');
const path     = require('path');
const bcrypt   = require('bcryptjs');

// ✅ Load .env from ROOT folder (important!)
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const connectDB = require('../config/db');
const Admin     = require('../models/Admin');
const Student   = require('../models/Student');

async function seed() {

  console.log("Loaded MONGO_URI:", process.env.MONGO_URI); // Debug

  await connectDB();

  // Load and seed admins
  const admins = JSON.parse(fs.readFileSync(path.join(__dirname, 'admin.json')));
  await Admin.deleteMany({});
  
  for (let a of admins) {
    const hash = await bcrypt.hash(a.password, 10);
    await Admin.create({
      name: a.name,
      email: a.email,
      username: a.id,
      passwordHash: hash,
      dept: a.dept
    });
  }
  console.log(`✅ Seeded ${admins.length} admins`);

  // Load and seed students
  const students = JSON.parse(fs.readFileSync(path.join(__dirname, 'students.json')));
  await Student.deleteMany({});
  
  for (let s of students) {
    const hash = await bcrypt.hash(s.password, 10);
    await Student.create({
      grNumber: s.gr,
      name: s.name,
      email: s.email,
      department: s.department,
      mahadbtId: s.mahadbt,
      collegeFeePaid: s.collegeFee,
      hostelMember: s.isHostelMember,
      hostelFeePaid: s.hostelFee,
      busMember: s.isBusMember,
      busFeePaid: s.busFee,
      libraryDues: s.libraryDues ? 1 : 0,
      passwordHash: hash
    });
  }

  console.log(`✅ Seeded ${students.length} students`);

  process.exit();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
