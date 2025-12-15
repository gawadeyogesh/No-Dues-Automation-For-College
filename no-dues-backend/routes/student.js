const router = require('express').Router();
const { getStatus } = require('../controllers/studentController');
const { protect, studentOnly } = require('../middleware/auth');

router.use(protect, studentOnly);
router.get('/status', getStatus);

module.exports = router;
