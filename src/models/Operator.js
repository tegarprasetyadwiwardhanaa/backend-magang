const mongoose = require('mongoose');

const operatorSchema = new mongoose.Schema({
  operator_id: {
    type: String,
    required: true,
    unique: true
  },
  nama_operator: {
    type: String,
    required: [true, 'Operator name is required'],
    trim: true
  },
  nik: {
    type: String,
    required: [true, 'NIK is required'],
    unique: true
  },
  no_telepon: {
    type: String
  },
  sertifikasi: {
    type: [String],
    default: []
  },
  status: {
    type: String,
    enum: ['ACTIVE', 'INACTIVE', 'ON_LEAVE'],
    default: 'ACTIVE'
  }
}, {
  timestamps: true
});

operatorSchema.index({ nama_operator: 'text' });

module.exports = mongoose.model('Operator', operatorSchema);