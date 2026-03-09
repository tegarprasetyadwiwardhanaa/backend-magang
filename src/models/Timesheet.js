const mongoose = require('mongoose');

const timesheetSchema = new mongoose.Schema({
  timesheet_id: {
    type: String,
    required: true,
    unique: true
  },
  
  // Foreign Keys (sesuai ERD)
  admin_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    required: true
  },
  alat_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Alat',
    required: true
  },
  
  // Input manual data (sesuai laporan)
  eqp_code: {
    type: String,
    required: true,
    uppercase: true
  },
  eqp_name: {
    type: String,
    required: true
  },
  operator: {
    type: String,
    required: true
  },
  contractor: {
    type: String,
    required: true
  },
  periode: {
    type: String,
    required: true
  },
  tahun_unit: {
    type: Number,
    required: true
  },
  
  // Date
  tanggal: {
    type: Date,
    required: true
  },
  
  // Time Machine
  jam_mulai: {
    type: String,
    required: true
  },
  jam_selesai: {
    type: String,
    required: true
  },
  
  // Fuel
  fuel: {
    type: Number,
    default: 0
  },
  
  // Downtime codes X01-X07 (dalam jam)
  X01: { type: Number, default: 0 },
  X02: { type: Number, default: 0 },
  X03: { type: Number, default: 0 },
  X04: { type: Number, default: 0 },
  X05: { type: Number, default: 0 },
  X06: { type: Number, default: 0 },
  X07: { type: Number, default: 0 },
  
  // Work Time
  warming_up: {
    type: Number,
    default: 0
  },
  break_time: {
    type: Number,
    default: 0
  },
  
  // Activity & Location
  activity: {
    type: String
  },
  area: {
    type: String
  },
  location: {
    type: String
  },
  
  // Calculated fields
  total_hm: {
    type: Number,
    default: 0
  },
  
  // Remarks/Notes
  remarks: {
    type: String
  },
  
  // Status
  status: {
    type: String,
    enum: ['DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED'],
    default: 'SUBMITTED'
  }
  
}, {
  timestamps: true
});

// Calculate total HM before saving
timesheetSchema.pre('save', function(next) {
  // Parse jam_mulai dan jam_selesai (format HH:MM)
  const [startHour, startMin] = this.jam_mulai.split(':').map(Number);
  const [endHour, endMin] = this.jam_selesai.split(':').map(Number);
  
  const startMinutes = startHour * 60 + startMin;
  const endMinutes = endHour * 60 + endMin;
  
  const totalMinutes = endMinutes - startMinutes;
  const totalHours = totalMinutes / 60;
  
  // Total HM = total hours - warming up - break - downtime
  const totalDowntime = this.X01 + this.X02 + this.X03 + this.X04 + this.X05 + this.X06 + this.X07;
  this.total_hm = Math.max(0, totalHours - this.warming_up - this.break_time - totalDowntime);
  
  next();
});

// Indexes untuk query optimization
timesheetSchema.index({ tanggal: -1 });
timesheetSchema.index({ alat_id: 1, tanggal: -1 });
timesheetSchema.index({ periode: 1 });
timesheetSchema.index({ contractor: 1, periode: 1 });

module.exports = mongoose.model('Timesheet', timesheetSchema);