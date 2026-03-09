const Alat = require('../models/Alat');
const Operator = require('../models/Operator');
const Contractor = require('../models/Contractor');
const DowntimeCode = require('../models/DowntimeCode');

// ============ ALAT (Equipment) ============

// @desc    Create new alat
// @route   POST /api/master/alat
// @access  Private
exports.createAlat = async (req, res) => {
  try {
    const { kode_alat, nama_alat, tipe_alat, unit_price, tahun_unit, status, remarks } = req.body;

    const count = await Alat.countDocuments();
    const alat_id = `ALT${String(count + 1).padStart(5, '0')}`;

    const alat = await Alat.create({
      alat_id,
      kode_alat,
      nama_alat,
      tipe_alat,
      unit_price,
      tahun_unit,
      status: status || 'ACTIVE',
      remarks
    });

    res.status(201).json({
      success: true,
      message: 'Equipment created successfully',
      data: alat
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating equipment',
      error: error.message
    });
  }
};

// @desc    Get all alat
// @route   GET /api/master/alat
// @access  Private
exports.getAllAlat = async (req, res) => {
  try {
    const { status, tipe_alat } = req.query;
    const query = {};

    if (status) query.status = status;
    if (tipe_alat) query.tipe_alat = tipe_alat;

    const alat = await Alat.find(query).sort({ kode_alat: 1 });

    res.status(200).json({
      success: true,
      count: alat.length,
      data: alat
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching equipment',
      error: error.message
    });
  }
};

// @desc    Get single alat
// @route   GET /api/master/alat/:id
// @access  Private
exports.getAlatById = async (req, res) => {
  try {
    const alat = await Alat.findById(req.params.id);

    if (!alat) {
      return res.status(404).json({
        success: false,
        message: 'Equipment not found'
      });
    }

    res.status(200).json({
      success: true,
      data: alat
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching equipment',
      error: error.message
    });
  }
};

// @desc    Update alat
// @route   PUT /api/master/alat/:id
// @access  Private
exports.updateAlat = async (req, res) => {
  try {
    const alat = await Alat.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!alat) {
      return res.status(404).json({
        success: false,
        message: 'Equipment not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Equipment updated successfully',
      data: alat
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating equipment',
      error: error.message
    });
  }
};

// @desc    Delete alat
// @route   DELETE /api/master/alat/:id
// @access  Private
exports.deleteAlat = async (req, res) => {
  try {
    const alat = await Alat.findByIdAndDelete(req.params.id);

    if (!alat) {
      return res.status(404).json({
        success: false,
        message: 'Equipment not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Equipment deleted successfully',
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting equipment',
      error: error.message
    });
  }
};

// ============ OPERATOR ============

// @desc    Create new operator
// @route   POST /api/master/operator
// @access  Private
exports.createOperator = async (req, res) => {
  try {
    const { nama_operator, nik, no_telepon, sertifikasi, status } = req.body;

    const count = await Operator.countDocuments();
    const operator_id = `OPR${String(count + 1).padStart(5, '0')}`;

    const operator = await Operator.create({
      operator_id,
      nama_operator,
      nik,
      no_telepon,
      sertifikasi,
      status: status || 'ACTIVE'
    });

    res.status(201).json({
      success: true,
      message: 'Operator created successfully',
      data: operator
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating operator',
      error: error.message
    });
  }
};

// @desc    Get all operators
// @route   GET /api/master/operator
// @access  Private
exports.getAllOperators = async (req, res) => {
  try {
    const { status } = req.query;
    const query = {};

    if (status) query.status = status;

    const operators = await Operator.find(query).sort({ nama_operator: 1 });

    res.status(200).json({
      success: true,
      count: operators.length,
      data: operators
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching operators',
      error: error.message
    });
  }
};

// @desc    Get single operator
// @route   GET /api/master/operator/:id
// @access  Private
exports.getOperatorById = async (req, res) => {
  try {
    const operator = await Operator.findById(req.params.id);

    if (!operator) {
      return res.status(404).json({
        success: false,
        message: 'Operator not found'
      });
    }

    res.status(200).json({
      success: true,
      data: operator
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching operator',
      error: error.message
    });
  }
};

// @desc    Update operator
// @route   PUT /api/master/operator/:id
// @access  Private
exports.updateOperator = async (req, res) => {
  try {
    const operator = await Operator.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!operator) {
      return res.status(404).json({
        success: false,
        message: 'Operator not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Operator updated successfully',
      data: operator
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating operator',
      error: error.message
    });
  }
};

// @desc    Delete operator
// @route   DELETE /api/master/operator/:id
// @access  Private
exports.deleteOperator = async (req, res) => {
  try {
    const operator = await Operator.findByIdAndDelete(req.params.id);

    if (!operator) {
      return res.status(404).json({
        success: false,
        message: 'Operator not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Operator deleted successfully',
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting operator',
      error: error.message
    });
  }
};

// ============ CONTRACTOR ============

// @desc    Create new contractor
// @route   POST /api/master/contractor
// @access  Private
exports.createContractor = async (req, res) => {
  try {
    const {
      nama_kontraktor,
      nama_perusahaan,
      no_kontrak,
      periode_kontrak_awal,
      periode_kontrak_akhir,
      pic_name,
      pic_phone,
      status
    } = req.body;

    const count = await Contractor.countDocuments();
    const contractor_id = `CTR${String(count + 1).padStart(5, '0')}`;

    const contractor = await Contractor.create({
      contractor_id,
      nama_kontraktor,
      nama_perusahaan,
      no_kontrak,
      periode_kontrak_awal,
      periode_kontrak_akhir,
      pic_name,
      pic_phone,
      status: status || 'ACTIVE'
    });

    res.status(201).json({
      success: true,
      message: 'Contractor created successfully',
      data: contractor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating contractor',
      error: error.message
    });
  }
};

// @desc    Get all contractors
// @route   GET /api/master/contractor
// @access  Private
exports.getAllContractors = async (req, res) => {
  try {
    const { status } = req.query;
    const query = {};

    if (status) query.status = status;

    const contractors = await Contractor.find(query).sort({ nama_kontraktor: 1 });

    res.status(200).json({
      success: true,
      count: contractors.length,
      data: contractors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching contractors',
      error: error.message
    });
  }
};

// @desc    Get single contractor
// @route   GET /api/master/contractor/:id
// @access  Private
exports.getContractorById = async (req, res) => {
  try {
    const contractor = await Contractor.findById(req.params.id);

    if (!contractor) {
      return res.status(404).json({
        success: false,
        message: 'Contractor not found'
      });
    }

    res.status(200).json({
      success: true,
      data: contractor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching contractor',
      error: error.message
    });
  }
};

// @desc    Update contractor
// @route   PUT /api/master/contractor/:id
// @access  Private
exports.updateContractor = async (req, res) => {
  try {
    const contractor = await Contractor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!contractor) {
      return res.status(404).json({
        success: false,
        message: 'Contractor not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Contractor updated successfully',
      data: contractor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating contractor',
      error: error.message
    });
  }
};

// @desc    Delete contractor
// @route   DELETE /api/master/contractor/:id
// @access  Private
exports.deleteContractor = async (req, res) => {
  try {
    const contractor = await Contractor.findByIdAndDelete(req.params.id);

    if (!contractor) {
      return res.status(404).json({
        success: false,
        message: 'Contractor not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Contractor deleted successfully',
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting contractor',
      error: error.message
    });
  }
};

// ============ DOWNTIME CODE ============

// @desc    Get all downtime codes
// @route   GET /api/master/downtime-code
// @access  Private
exports.getAllDowntimeCodes = async (req, res) => {
  try {
    const downtimeCodes = await DowntimeCode.find({ isActive: true }).sort({ kode_downtime: 1 });

    res.status(200).json({
      success: true,
      count: downtimeCodes.length,
      data: downtimeCodes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching downtime codes',
      error: error.message
    });
  }
};