const express = require('express');
const router = express.Router();
const {
  // Alat
  createAlat,
  getAllAlat,
  getAlatById,
  updateAlat,
  deleteAlat,
  // Operator
  createOperator,
  getAllOperators,
  getOperatorById,
  updateOperator,
  deleteOperator,
  // Contractor
  createContractor,
  getAllContractors,
  getContractorById,
  updateContractor,
  deleteContractor,
  // Downtime Code
  getAllDowntimeCodes
} = require('../controllers/master.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);

// Alat routes
router.route('/alat')
  .post(createAlat)
  .get(getAllAlat);

router.route('/alat/:id')
  .get(getAlatById)
  .put(updateAlat)
  .delete(deleteAlat);

// Operator routes
router.route('/operator')
  .post(createOperator)
  .get(getAllOperators);

router.route('/operator/:id')
  .get(getOperatorById)
  .put(updateOperator)
  .delete(deleteOperator);

// Contractor routes
router.route('/contractor')
  .post(createContractor)
  .get(getAllContractors);

router.route('/contractor/:id')
  .get(getContractorById)
  .put(updateContractor)
  .delete(deleteContractor);

// Downtime code routes
router.get('/downtime-code', getAllDowntimeCodes);

module.exports = router;