const mongoose = require('mongoose');

const beritaAcaraSchema = new mongoose.Schema({
  berita_id: {
    type: String,
    required: true,
    unique: true
  },
  
  // Header Information
  nama_kontraktor: {
    type: String,
    required: true
  },
  no_berita_acara: {
    type: String,
    required: true,
    unique: true
  },
  nama_proyek: {
    type: String,
    required: true
  },
  periode_awal: {
    type: Date,
    required: true
  },
  periode_akhir: {
    type: Date,
    required: true
  },
  
  // Summary data dari timesheet
  alat_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Alat'
  },
  
  // Rekapitulasi per unit
  unit: {
    type: String,
    required: true
  },
  code: {
    type: String,
    required: true
  },
  actual: {
    type: Number,
    default: 0
  },
  charge: {
    type: Number,
    default: 0
  },
  
  // Calculated from timesheet
  jam_ditagih: {
    type: Number,
    default: 0
  },
  
  // Remarks
  lokasi: {
    type: String
  },
  remarks: {
    type: String
  },
  
  // Status & Approval
  status: {
    type: String,
    enum: ['DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'REJECTED'],
    default: 'DRAFT'
  },
  
  approved_by: {
    type: String
  },
  approved_date: {
    type: Date
  }
  
}, {
  timestamps: true
});

// Index
beritaAcaraSchema.index({ periode_awal: 1, periode_akhir: 1 });
beritaAcaraSchema.index({ nama_kontraktor: 1 });

module.exports = mongoose.model('BeritaAcara', beritaAcaraSchema);