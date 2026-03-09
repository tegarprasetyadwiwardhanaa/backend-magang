const express = require('express');
const router = express.Router();
const {
  generateBeritaAcara,
  getBeritaAcara,
  getBeritaAcaraById,
  updateBeritaAcara,
  deleteBeritaAcara,
  approveBeritaAcara
} = require('../controllers/beritaAcara.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);

router.post('/generate', generateBeritaAcara);

router.route('/')
  .get(getBeritaAcara);

router.route('/:id')
  .get(getBeritaAcaraById)
  .put(updateBeritaAcara)
  .delete(deleteBeritaAcara);

router.put('/:id/approve', approveBeritaAcara);

module.exports = router;