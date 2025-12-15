const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema(
  {
    grNumber: { type: String, unique: true },
    name: String,
    email: { type: String, unique: true },
    department: String,
    mahadbtId: String,
    collegeFeePaid: Number,
    hostelMember: Boolean,
    hostelFeePaid: Number,
    busMember: Boolean,
    busFeePaid: Number,
    libraryDues: Number,
    passwordHash: String,
    temporary: { type: Boolean, default: false },
    manualComplete: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", StudentSchema);
