const MonthlyProgress = require('../models/MonthlyProgress');
const Timesheet = require('../models/Timesheet');
const Alat = require('../models/Alat');
const moment = require('moment');

// @desc    Generate Monthly Progress from timesheet
// @route   POST /api/monthly-progress/generate
// @access  Private
exports.generateMonthlyProgress = async (req, res) => {
  try {

    const {
      periode_bulan,
      periode_tahun,
      company,
      sector,
      no_kontraktor,
      nama_kontraktor,
      contract_periode,
      kind_of_work,
      payment_aging
    } = req.body;

    // ==============================
    // Convert month name → month index
    // ==============================

    const monthIndex = moment().month(periode_bulan).month();

    const startDate = moment({
      year: periode_tahun,
      month: monthIndex,
      day: 1
    }).startOf('month').toDate();

    const endDate = moment({
      year: periode_tahun,
      month: monthIndex
    }).endOf('month').toDate();


    // ==============================
    // Get Timesheets
    // ==============================

    const timesheets = await Timesheet.find({
      tanggal: {
        $gte: startDate,
        $lte: endDate
      }
    }).populate('alat_id');


    if (timesheets.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No timesheet data found for this period'
      });
    }


    // ==============================
    // Group By Equipment
    // ==============================

    const equipmentMap = {};

    timesheets.forEach(ts => {

      const key = ts.eqp_code;

      if (!equipmentMap[key]) {

        equipmentMap[key] = {
          description: ts.eqp_name,
          code: ts.eqp_code,
          uom: 'HM',
          this_month_work_result: 0,
          unit_price: ts.alat_id ? ts.alat_id.unit_price : 0,
          total_amount: 0,
          add_less: 0,
          net_payment: 0,
          pph23_25: 0,
          material: 0,
          finally: 0,
          finally_amount: 0,
          net_paid: 0
        };

      }

      equipmentMap[key].this_month_work_result += ts.total_hm;

    });


    // ==============================
    // Convert object → array
    // ==============================

    const details = Object.values(equipmentMap).map((item, index) => ({

      detail_id: `DTL${String(index + 1).padStart(3, '0')}`,
      ...item

    }));


    // ==============================
    // Generate Monthly Progress ID
    // ==============================

    const count = await MonthlyProgress.countDocuments();

    const monthlyprogress_id =
      `MP${String(count + 1).padStart(6, '0')}`;


    // ==============================
    // Save Monthly Progress
    // ==============================

    const monthlyProgress = await MonthlyProgress.create({

      monthlyprogress_id,

      periode_bulan,
      periode_tahun,

      company,
      sector,
      no_kontraktor,
      nama_kontraktor,

      contract_periode,
      kind_of_work,
      payment_aging,

      details,

      status: 'DRAFT'

    });


    res.status(201).json({
      success: true,
      message: 'Monthly Progress generated successfully',
      data: monthlyProgress
    });


  } catch (error) {

    console.error('Generate Monthly Progress error:', error);

    res.status(500).json({
      success: false,
      message: 'Error generating Monthly Progress',
      error: error.message
    });

  }
};

// @desc    Get all Monthly Progress
// @route   GET /api/monthly-progress
// @access  Private
exports.getMonthlyProgress = async (req, res) => {
  try {
    const {
      periode_bulan,
      periode_tahun,
      nama_kontraktor,
      status,
      page = 1,
      limit = 20
    } = req.query;

    const query = {};

    if (periode_bulan) query.periode_bulan = periode_bulan;
    if (periode_tahun) query.periode_tahun = parseInt(periode_tahun);
    if (nama_kontraktor) query.nama_kontraktor = nama_kontraktor;
    if (status) query.status = status;

    const skip = (page - 1) * limit;

    const monthlyProgress = await MonthlyProgress.find(query)
      .sort({ periode_tahun: -1, periode_bulan: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await MonthlyProgress.countDocuments(query);

    res.status(200).json({
      success: true,
      count: monthlyProgress.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: monthlyProgress
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching Monthly Progress',
      error: error.message
    });
  }
};

// @desc    Get single Monthly Progress
// @route   GET /api/monthly-progress/:id
// @access  Private
exports.getMonthlyProgressById = async (req, res) => {
  try {
    const monthlyProgress = await MonthlyProgress.findById(req.params.id);

    if (!monthlyProgress) {
      return res.status(404).json({
        success: false,
        message: 'Monthly Progress not found'
      });
    }

    res.status(200).json({
      success: true,
      data: monthlyProgress
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching Monthly Progress',
      error: error.message
    });
  }
};

// @desc    Update Monthly Progress
// @route   PUT /api/monthly-progress/:id
// @access  Private
exports.updateMonthlyProgress = async (req, res) => {
  try {
    let monthlyProgress = await MonthlyProgress.findById(req.params.id);

    if (!monthlyProgress) {
      return res.status(404).json({
        success: false,
        message: 'Monthly Progress not found'
      });
    }

    if (monthlyProgress.status === 'APPROVED' || monthlyProgress.status === 'PAID') {
      return res.status(400).json({
        success: false,
        message: 'Cannot update approved or paid Monthly Progress'
      });
    }

    monthlyProgress = await MonthlyProgress.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Monthly Progress updated successfully',
      data: monthlyProgress
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating Monthly Progress',
      error: error.message
    });
  }
};

// @desc    Delete Monthly Progress
// @route   DELETE /api/monthly-progress/:id
// @access  Private
exports.deleteMonthlyProgress = async (req, res) => {
  try {
    const monthlyProgress = await MonthlyProgress.findById(req.params.id);

    if (!monthlyProgress) {
      return res.status(404).json({
        success: false,
        message: 'Monthly Progress not found'
      });
    }

    if (monthlyProgress.status !== 'DRAFT') {
      return res.status(400).json({
        success: false,
        message: 'Can only delete draft Monthly Progress'
      });
    }

    await monthlyProgress.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Monthly Progress deleted successfully',
      data: {}
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting Monthly Progress',
      error: error.message
    });
  }
};

// @desc    Approve Monthly Progress
// @route   PUT /api/monthly-progress/:id/approve
// @access  Private (admin/supervisor only)
exports.approveMonthlyProgress = async (req, res) => {
  try {
    const monthlyProgress = await MonthlyProgress.findById(req.params.id);

    if (!monthlyProgress) {
      return res.status(404).json({
        success: false,
        message: 'Monthly Progress not found'
      });
    }

    monthlyProgress.status = 'APPROVED';
    monthlyProgress.approved_by = req.admin.fullName;
    monthlyProgress.approved_date = new Date();

    await monthlyProgress.save();

    res.status(200).json({
      success: true,
      message: 'Monthly Progress approved successfully',
      data: monthlyProgress
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error approving Monthly Progress',
      error: error.message
    });
  }
};