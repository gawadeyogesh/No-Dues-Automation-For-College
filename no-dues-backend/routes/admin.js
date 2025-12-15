const router = require('express').Router();
const {
  listStudents,
  markComplete,
  overrideSection,
  revertComplete,
} = require('../controllers/adminController');

const { protect, adminOnly } = require('../middleware/auth');

// Apply authentication & admin middleware to all routes
router.use(protect, adminOnly);

// GET: list students (pending, completed, temporary)
router.get('/students', listStudents);

// POST: mark a student as manually complete
router.post('/students/:grNumber/complete', markComplete);

// POST: override a specific section for a student
router.post('/students/:grNumber/override', overrideSection);

// POST: revert a temporary/manualComplete student back to pending
router.post('/students/:grNumber/revert', revertComplete);

module.exports = router;
