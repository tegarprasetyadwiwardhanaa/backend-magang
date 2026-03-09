const BeritaAcara = require('../models/BeritaAcara');
const Timesheet = require('../models/Timesheet');
const moment = require('moment');

// @desc    Generate Berita Acara from timesheet
// @route   POST /api/berita-acara/generate
// @access  Private
exports.generateBeritaAcara = async (req, res) => {
  try {
    const {
      nama_kontraktor,
      nama_proyek,
      periode_awal,
      periode_akhir,
      eqp_code
    } = req.body;

    // Get all timesheets in this period
    const timesheets = await Timesheet.find({
    eqp_code: eqp_code,
    tanggal: {
        $gte: new Date(periode_awal),
        $lte: new Date(periode_akhir)
    }
    }).populate('alat_id');

    if (timesheets.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No timesheet data found for this period'
      });
    }

    // Calculate totals
    let totalActual = 0;
    let totalCharge = 0;

    timesheets.forEach(ts => {
      totalActual += ts.total_hm;
      totalCharge += ts.total_hm; // Bisa disesuaikan dengan business logic
    });

    // Generate berita_id
    const count = await BeritaAcara.countDocuments();
    const berita_id = `BA${String(count + 1).padStart(6, '0')}`;

    // Generate no_berita_acara
    const monthYear = moment(periode_awal).format('MM/YYYY');
    const no_berita_acara = `BA/${nama_kontraktor}/${monthYear}/${count + 1}`;

    const beritaAcara = await BeritaAcara.create({
      berita_id,
      nama_kontraktor,
      no_berita_acara,
      nama_proyek,
      periode_awal,
      periode_akhir,
      alat_id: timesheets[0].alat_id._id,
      unit: timesheets[0].eqp_name,
      code: eqp_code,
      actual: totalActual,
      charge: totalCharge,
      jam_ditagih: totalCharge,
      status: 'DRAFT'
    });

    res.status(201).json({
      success: true,
      message: 'Berita Acara generated successfully',
      data: beritaAcara
    });

  } catch (error) {
    console.error('Generate Berita Acara error:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating Berita Acara',
      error: error.message
    });
  }
};

// @desc    Get all Berita Acara
// @route   GET /api/berita-acara
// @access  Private
exports.getBeritaAcara = async (req, res) => {
  try {
    const {
      nama_kontraktor,
      status,
      startDate,
      endDate,
      page = 1,
      limit = 20
    } = req.query;

    const query = {};

    if (nama_kontraktor) query.nama_kontraktor = nama_kontraktor;
    if (status) query.status = status;

    if (startDate && endDate) {
      query.periode_awal = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const skip = (page - 1) * limit;

    const beritaAcara = await BeritaAcara.find(query)
      .populate('alat_id')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await BeritaAcara.countDocuments(query);

    res.status(200).json({
      success: true,
      count: beritaAcara.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: beritaAcara
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching Berita Acara',
      error: error.message
    });
  }
};

// @desc    Get single Berita Acara
// @route   GET /api/berita-acara/:id
// @access  Private
exports.getBeritaAcaraById = async (req, res) => {
  try {
    const beritaAcara = await BeritaAcara.findById(req.params.id)
      .populate('alat_id');

    if (!beritaAcara) {
      return res.status(404).json({
        success: false,
        message: 'Berita Acara not found'
      });
    }

    res.status(200).json({
      success: true,
      data: beritaAcara
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching Berita Acara',
      error: error.message
    });
  }
};

// @desc    Update Berita Acara
// @route   PUT /api/berita-acara/:id
// @access  Private
exports.updateBeritaAcara = async (req, res) => {
  try {
    let beritaAcara = await BeritaAcara.findById(req.params.id);

    if (!beritaAcara) {
      return res.status(404).json({
        success: false,
        message: 'Berita Acara not found'
      });
    }

    if (beritaAcara.status === 'APPROVED') {
      return res.status(400).json({
        success: false,
        message: 'Cannot update approved Berita Acara'
      });
    }

    beritaAcara = await BeritaAcara.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Berita Acara updated successfully',
      data: beritaAcara
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating Berita Acara',
      error: error.message
    });
  }
};

// @desc    Delete Berita Acara
// @route   DELETE /api/berita-acara/:id
// @access  Private
exports.deleteBeritaAcara = async (req, res) => {
  try {
    const beritaAcara = await BeritaAcara.findById(req.params.id);

    if (!beritaAcara) {
      return res.status(404).json({
        success: false,
        message: 'Berita Acara not found'
      });
    }

    if (beritaAcara.status === 'APPROVED') {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete approved Berita Acara'
      });
    }

    await beritaAcara.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Berita Acara deleted successfully',
      data: {}
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting Berita Acara',
      error: error.message
    });
  }
};

// @desc    Approve Berita Acara
// @route   PUT /api/berita-acara/:id/approve
// @access  Private
exports.approveBeritaAcara = async (req, res) => {
  try {
    const beritaAcara = await BeritaAcara.findById(req.params.id);

    if (!beritaAcara) {
      return res.status(404).json({
        success: false,
        message: 'Berita Acara not found'
      });
    }

    beritaAcara.status = 'APPROVED';
    beritaAcara.approved_by = req.admin.fullName;
    beritaAcara.approved_date = new Date();

    await beritaAcara.save();

    res.status(200).json({
      success: true,
      message: 'Berita Acara approved successfully',
      data: beritaAcara
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error approving Berita Acara',
      error: error.message
    });
  }
};