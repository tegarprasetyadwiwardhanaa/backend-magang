const express = require('express');
const router = express.Router();
const {
  generateMonthlyProgress,
  getMonthlyProgress,
  getMonthlyProgressById,
  updateMonthlyProgress,
  deleteMonthlyProgress,
  approveMonthlyProgress
} = require('../controllers/monthlyProgress.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);

router.post('/generate', generateMonthlyProgress);

router.route('/')
  .get(getMonthlyProgress);

router.route('/:id')
  .get(getMonthlyProgressById)
  .put(updateMonthlyProgress)
  .delete(deleteMonthlyProgress);

router.put('/:id/approve', approveMonthlyProgress);

module.exports = router;