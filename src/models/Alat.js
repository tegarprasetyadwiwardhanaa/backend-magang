const mongoose = require('mongoose');

const alatSchema = new mongoose.Schema({
  alat_id: {
    type: String,
    required: true,
    unique: true
  },
  kode_alat: {
    type: String,
    required: [true, 'Equipment code is required'],
    unique: true,
    uppercase: true,
    trim: true
  },
  nama_alat: {
    type: String,
    required: [true, 'Equipment name is required'],
    trim: true
  },
  tipe_alat: {
    type: String,
    enum: ['EXCAVATOR', 'GRADER', 'GRAPPLE', 'COMPACTOR', 'FORWARDER', 'SKIDDER', 'LOADER', 'BULLDOZER', 'OTHER'],
    required: true
  },
  unit_price: {
    type: Number,
    required: [true, 'Unit price is required'],
    min: 0
  },
  tahun_unit: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['ACTIVE', 'MAINTENANCE', 'INACTIVE'],
    default: 'ACTIVE'
  },
  remarks: {
    type: String
  }
}, {
  timestamps: true
});

// Index untuk pencarian cepat
alatSchema.index({ kode_alat: 1, status: 1 });

module.exports = mongoose.model('Alat', alatSchema);