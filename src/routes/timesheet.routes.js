const express = require('express');
const router = express.Router();
const {
  createTimesheet,
  getTimesheets,
  getTimesheet,
  updateTimesheet,
  deleteTimesheet,
  getSummaryByPeriode
} = require('../controllers/timesheet.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect); // All routes are protected

router.route('/')
  .post(createTimesheet)
  .get(getTimesheets);

router.route('/:id')
  .get(getTimesheet)
  .put(updateTimesheet)
  .delete(deleteTimesheet);

router.get('/summary/:periode', getSummaryByPeriode);

module.exports = router;