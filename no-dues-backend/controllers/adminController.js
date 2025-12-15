const Student = require("../models/Student");
const DuesLog = require("../models/DuesLog");

// Helper: pick previous status fields to log
const getPreviousStatus = (student) => ({
  mahadbtId: student.mahadbtId,
  collegeFeePaid: student.collegeFeePaid,
  hostelMember: student.hostelMember,
  hostelFeePaid: student.hostelFeePaid,
  busMember: student.busMember,
  busFeePaid: student.busFeePaid,
  libraryDues: student.libraryDues,
  manualComplete: student.manualComplete,
});

// GET /api/admin/students?completed=true|false|temporary
exports.listStudents = async (req, res) => {
  const { completed } = req.query;

  try {
    const students = await Student.find().lean();

    const filtered = students.filter((s) => {
      const checks = [
        !!s.mahadbtId,
        s.collegeFeePaid >= 40000,
        !s.hostelMember || s.hostelFeePaid >= 20000,
        !s.busMember || s.busFeePaid >= 20000,
        s.libraryDues === 0,
      ];
      const isAutoComplete = checks.every(Boolean);

      if (completed === "temporary") return s.manualComplete === true;
      if (completed === "true") return isAutoComplete && !s.manualComplete;
      return !isAutoComplete && !s.manualComplete;
    });

    const response = filtered.map((s) => ({
      name: s.name,
      grNumber: s.grNumber,
      manualComplete: s.manualComplete,
      collegeFeePaid: s.collegeFeePaid,
      hostelFeePaid: s.hostelFeePaid,
      busFeePaid: s.busFeePaid,
      libraryDues: s.libraryDues,
      mahadbtId: s.mahadbtId,
    }));

    res.json(response);
  } catch (err) {
    console.error("Error in listStudents:", err.stack);
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/admin/students/:grNumber/complete
exports.markComplete = async (req, res) => {
  const { grNumber } = req.params;
  const adminUser = req.user;

  try {
    const student = await Student.findOne({ grNumber });
    if (!student)
      return res.status(404).json({ message: `Student not found: ${grNumber}` });

    if (student.manualComplete)
      return res
        .status(400)
        .json({ message: `Student ${grNumber} is already manually completed` });

    const prev = getPreviousStatus(student);

    student.manualComplete = true;
    await student.save();

    await DuesLog.create({
      grNumber,
      actionBy: adminUser.id,
      section: "all",
      previousStatus: JSON.stringify(prev),
      newStatus: "complete",
    });

    res.json({ message: `Student ${grNumber} manually marked as complete` });
  } catch (err) {
    console.error("Error in markComplete:", err.stack);
    res.status(500).json({ message: "Server error: " + err.message });
  }
};

// POST /api/admin/students/:grNumber/override
exports.overrideSection = async (req, res) => {
  const { grNumber } = req.params;
  const { section, status } = req.body;
  const adminUser = req.user;

  const allowedSections = ["student", "college", "hostel", "bus", "library"];
  if (!allowedSections.includes(section))
    return res.status(400).json({ message: "Invalid section" });

  if (!["approved", "pending"].includes(status))
    return res.status(400).json({ message: "Invalid status" });

  try {
    const student = await Student.findOne({ grNumber });
    if (!student)
      return res.status(404).json({ message: `Student not found: ${grNumber}` });

    const prev = getPreviousStatus(student);

    // Apply override
    switch (section) {
      case "student":
        student.mahadbtId = status === "approved" ? student.mahadbtId || "Overridden" : "";
        break;
      case "college":
        student.collegeFeePaid = status === "approved" ? 40000 : 0;
        break;
      case "hostel":
        student.hostelMember = status === "approved";
        student.hostelFeePaid = status === "approved" ? 20000 : 0;
        break;
      case "bus":
        student.busMember = status === "approved";
        student.busFeePaid = status === "approved" ? 20000 : 0;
        break;
      case "library":
        student.libraryDues = status === "approved" ? 0 : 1;
        break;
    }

    await student.save();

    await DuesLog.create({
      grNumber,
      actionBy: adminUser.id,
      section,
      previousStatus: JSON.stringify(prev),
      newStatus: status,
    });

    res.json({ message: `Section '${section}' overridden to '${status}' for ${grNumber}` });
  } catch (err) {
    console.error("Error in overrideSection:", err.stack);
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/admin/students/:grNumber/revert
exports.revertComplete = async (req, res) => {
  const { grNumber } = req.params;
  const adminUser = req.user;

  try {
    const student = await Student.findOne({ grNumber });
    if (!student)
      return res.status(404).json({ message: `Student not found: ${grNumber}` });

    if (!student.manualComplete)
      return res
        .status(400)
        .json({ message: `Student ${grNumber} is not manually completed` });

    const prev = getPreviousStatus(student);

    // Revert manualComplete to false
    student.manualComplete = false;
    await student.save();

    await DuesLog.create({
      grNumber,
      actionBy: adminUser.id,
      section: "all",
      previousStatus: JSON.stringify(prev),
      newStatus: "reverted",
    });

    res.json({ message: `Student ${grNumber} reverted to pending status` });
  } catch (err) {
    console.error("Error in revertComplete:", err.stack);
    res.status(500).json({ message: "Server error" });
  }
};
