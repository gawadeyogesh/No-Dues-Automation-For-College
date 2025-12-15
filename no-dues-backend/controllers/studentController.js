// controllers/studentController.js
const Student = require('../models/Student');

exports.getStatus = async (req, res) => {
  try {
    const s = await Student.findById(req.user.id).lean();
    if (!s) return res.status(404).json({ message: 'Not found' });

    const list = [
      {
        _id: 'student',
        department: 'Student Section',
        completed: Boolean(s.mahadbtId),
        linkText:  s.mahadbtId ? 'View' : 'Enter',
        url:       s.mahadbtId ? '/profile' : '/complete-student-info'
      },
      {
        _id: 'college',
        department: 'College Fees',
        completed:  s.collegeFeePaid >= 40000,
        linkText:   s.collegeFeePaid >= 40000 ? 'View' : 'Pay',
        url:        'https://tkiet.institutesync.com/app/login'
      },
      {
        _id: 'hostel',
        department: 'Hostel',
        completed:  !s.hostelMember || s.hostelFeePaid >= 20000,
        linkText:   s.hostelMember
                    ? (s.hostelFeePaid >= 20000 ? 'View' : 'Pay')
                    : '-',
        url:        s.hostelMember
                    ? 'https://tkiet.institutesync.com/app/login'
                    : ''
      },
      {
        _id: 'bus',
        department: 'Bus',
        completed:  !s.busMember || s.busFeePaid >= 20000,
        linkText:   s.busMember
                    ? (s.busFeePaid >= 20000 ? 'View' : 'Pay')
                    : '-',
        url:        s.busMember
                    ? 'https://tkiet.institutesync.com/app/login'
                    : ''
      },
      {
        _id: 'library',
        department: 'Library',
        completed:  s.libraryDues === 0,
        linkText:   s.libraryDues === 0 ? 'View' : 'Pay',
        url:        ''
      }
    ];

    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
