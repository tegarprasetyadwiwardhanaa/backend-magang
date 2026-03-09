const mongoose = require('mongoose');

const downtimeCodeSchema = new mongoose.Schema({
  kode_downtime: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  deskripsi: {
    type: String,
    required: true
  },
  kategori: {
    type: String,
    enum: ['MECHANICAL', 'ELECTRICAL', 'WEATHER', 'FUEL', 'OPERATOR', 'ADMINISTRATIVE', 'OTHER'],
    default: 'OTHER'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('DowntimeCode', downtimeCodeSchema);