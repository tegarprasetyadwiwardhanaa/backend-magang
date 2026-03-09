const Timesheet = require('../models/Timesheet');
const Alat = require('../models/Alat');
const moment = require('moment');

// @desc    Create new timesheet
// @route   POST /api/timesheet
// @access  Private
exports.createTimesheet = async (req, res) => {
  try {
    const {
      alat_id,
      eqp_code,
      eqp_name,
      operator,
      contractor,
      periode,
      tahun_unit,
      tanggal,
      jam_mulai,
      jam_selesai,
      fuel,
      X01, X02, X03, X04, X05, X06, X07,
      warming_up,
      break_time,
      activity,
      area,
      location,
      remarks
    } = req.body;

    // Generate timesheet_id
    const count = await Timesheet.countDocuments();
    const timesheet_id = `TS${String(count + 1).padStart(6, '0')}`;

    const timesheet = await Timesheet.create({
      timesheet_id,
      admin_id: req.admin._id,
      alat_id,
      eqp_code,
      eqp_name,
      operator,
      contractor,
      periode,
      tahun_unit,
      tanggal,
      jam_mulai,
      jam_selesai,
      fuel: fuel || 0,
      X01: X01 || 0,
      X02: X02 || 0,
      X03: X03 || 0,
      X04: X04 || 0,
      X05: X05 || 0,
      X06: X06 || 0,
      X07: X07 || 0,
      warming_up: warming_up || 0,
      break_time: break_time || 0,
      activity,
      area,
      location,
      remarks,
      status: 'SUBMITTED'
    });

    res.status(201).json({
      success: true,
      message: 'Timesheet created successfully',
      data: timesheet
    });

  } catch (error) {
    console.error('Create timesheet error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating timesheet',
      error: error.message
    });
  }
};

// @desc    Get all timesheets with filters
// @route   GET /api/timesheet
// @access  Private
exports.getTimesheets = async (req, res) => {
  try {
    const {
      periode,
      contractor,
      eqp_code,
      startDate,
      endDate,
      page = 1,
      limit = 50
    } = req.query;

    // Build query
    const query = {};

    if (periode) query.periode = periode;
    if (contractor) query.contractor = contractor;
    if (eqp_code) query.eqp_code = eqp_code;

    if (startDate && endDate) {
      query.tanggal = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    // Pagination
    const skip = (page - 1) * limit;

    const timesheets = await Timesheet.find(query)
      .populate('alat_id', 'kode_alat nama_alat')
      .populate('admin_id', 'username fullName')
      .sort({ tanggal: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Timesheet.countDocuments(query);

    res.status(200).json({
      success: true,
      count: timesheets.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: timesheets
    });

  } catch (error) {
    console.error('Get timesheets error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching timesheets',
      error: error.message
    });
  }
};

// @desc    Get single timesheet
// @route   GET /api/timesheet/:id
// @access  Private
exports.getTimesheet = async (req, res) => {
  try {
    const timesheet = await Timesheet.findById(req.params.id)
      .populate('alat_id')
      .populate('admin_id', 'username fullName');

    if (!timesheet) {
      return res.status(404).json({
        success: false,
        message: 'Timesheet not found'
      });
    }

    res.status(200).json({
      success: true,
      data: timesheet
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching timesheet',
      error: error.message
    });
  }
};

// @desc    Update timesheet
// @route   PUT /api/timesheet/:id
// @access  Private
exports.updateTimesheet = async (req, res) => {
  try {
    let timesheet = await Timesheet.findById(req.params.id);

    if (!timesheet) {
      return res.status(404).json({
        success: false,
        message: 'Timesheet not found'
      });
    }

    // Don't allow update if approved
    if (timesheet.status === 'APPROVED') {
      return res.status(400).json({
        success: false,
        message: 'Cannot update approved timesheet'
      });
    }

    timesheet = await Timesheet.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      message: 'Timesheet updated successfully',
      data: timesheet
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating timesheet',
      error: error.message
    });
  }
};

// @desc    Delete timesheet
// @route   DELETE /api/timesheet/:id
// @access  Private
exports.deleteTimesheet = async (req, res) => {
  try {
    const timesheet = await Timesheet.findById(req.params.id);

    if (!timesheet) {
      return res.status(404).json({
        success: false,
        message: 'Timesheet not found'
      });
    }

    // Don't allow delete if approved
    if (timesheet.status === 'APPROVED') {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete approved timesheet'
      });
    }

    await timesheet.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Timesheet deleted successfully',
      data: {}
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting timesheet',
      error: error.message
    });
  }
};

// @desc    Get summary timesheet by periode
// @route   GET /api/timesheet/summary/:periode
// @access  Private
exports.getSummaryByPeriode = async (req, res) => {
  try {
    const { periode } = req.params;
    const { contractor, eqp_code } = req.query;

    const query = { periode };
    if (contractor) query.contractor = contractor;
    if (eqp_code) query.eqp_code = eqp_code;

    const timesheets = await Timesheet.find(query).sort({ tanggal: 1 });

    // Calculate summary
    const summary = {
      periode,
      contractor,
      eqp_code,
      total_hm_warming_up: 0,
      total_fuel: 0,
      total_hm: 0,
      total_downtime: 0,
      details: timesheets
    };

    timesheets.forEach(ts => {
      summary.total_hm_warming_up += ts.warming_up;
      summary.total_fuel += ts.fuel;
      summary.total_hm += ts.total_hm;
      const downtime = ts.X01 + ts.X02 + ts.X03 + ts.X04 + ts.X05 + ts.X06 + ts.X07;
      summary.total_downtime += downtime;
    });

    res.status(200).json({
      success: true,
      data: summary
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error generating summary',
      error: error.message
    });
  }
};