const mongoose = require('mongoose');

const contractorSchema = new mongoose.Schema({
  contractor_id: {
    type: String,
    required: true,
    unique: true
  },
  nama_kontraktor: {
    type: String,
    required: [true, 'Contractor name is required'],
    trim: true
  },
  nama_perusahaan: {
    type: String,
    required: true
  },
  no_kontrak: {
    type: String,
    unique: true
  },
  periode_kontrak_awal: {
    type: Date
  },
  periode_kontrak_akhir: {
    type: Date
  },
  pic_name: {
    type: String
  },
  pic_phone: {
    type: String
  },
  status: {
    type: String,
    enum: ['ACTIVE', 'INACTIVE', 'SUSPENDED'],
    default: 'ACTIVE'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Contractor', contractorSchema);