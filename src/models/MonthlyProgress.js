const mongoose = require('mongoose');

// Detail Progress Item Schema
const detailProgressSchema = new mongoose.Schema({
  detail_id: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  code: {
    type: String,
    required: true
  },
  uom: {
    type: String,
    default: 'HM'
  },
  this_month_work_result: {
    type: Number,
    default: 0
  },
  unit_price: {
    type: Number,
    required: true
  },
  total_amount: {
    type: Number,
    default: 0
  },
  add_less: {
    type: Number,
    default: 0
  },
  net_payment: {
    type: Number,
    default: 0
  },
  pph23_25: {
    type: Number,
    default: 0
  },
  material: {
    type: Number,
    default: 0
  },
  finally: {
    type: Number,
    default: 0
  },
  finally_amount: {
    type: Number,
    default: 0
  },
  net_paid: {
    type: Number,
    default: 0
  }
}, { _id: false });

// Main Monthly Progress Schema
const monthlyProgressSchema = new mongoose.Schema({
  monthlyprogress_id: {
    type: String,
    required: true,
    unique: true
  },
  
  // Header Info
  periode_bulan: {
    type: String,
    required: true
  },
  periode_tahun: {
    type: Number,
    required: true
  },
  
  // Company & Contract Info
  company: {
    type: String,
    required: true
  },
  sector: {
    type: String,
    required: true
  },
  no_kontraktor: {
    type: String,
    required: true
  },
  nama_kontraktor: {
    type: String,
    required: true
  },
  contract_periode: {
    type: String
  },
  kind_of_work: {
    type: String
  },
  payment_aging: {
    type: String
  },
  
  // Detail items (array of equipment)
  details: [detailProgressSchema],
  
  // Summary Totals
  total_amount: {
    type: Number,
    default: 0
  },
  total_net_payment: {
    type: Number,
    default: 0
  },
  total_pph: {
    type: Number,
    default: 0
  },
  total_deduction: {
    type: Number,
    default: 0
  },
  total_finally: {
    type: Number,
    default: 0
  },
  total_net_paid: {
    type: Number,
    default: 0
  },
  
  // Status
  status: {
    type: String,
    enum: ['DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'PAID'],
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

// Calculate totals before saving
monthlyProgressSchema.pre('save', function(next) {
  let totalAmount = 0;
  let totalNetPayment = 0;
  let totalPPH = 0;
  let totalDeduction = 0;
  let totalFinally = 0;
  let totalNetPaid = 0;
  
  this.details.forEach(detail => {
    // Calculate per detail
    detail.total_amount = detail.this_month_work_result * detail.unit_price;
    detail.net_payment = detail.total_amount + detail.add_less;
    detail.finally = detail.net_payment - detail.pph23_25 - detail.material;
    detail.net_paid = detail.finally;
    
    // Sum up totals
    totalAmount += detail.total_amount;
    totalNetPayment += detail.net_payment;
    totalPPH += detail.pph23_25;
    totalDeduction += detail.material;
    totalFinally += detail.finally;
    totalNetPaid += detail.net_paid;
  });
  
  this.total_amount = totalAmount;
  this.total_net_payment = totalNetPayment;
  this.total_pph = totalPPH;
  this.total_deduction = totalDeduction;
  this.total_finally = totalFinally;
  this.total_net_paid = totalNetPaid;
  
  next();
});

// Index
monthlyProgressSchema.index({ periode_bulan: 1, periode_tahun: 1 });
monthlyProgressSchema.index({ nama_kontraktor: 1 });

module.exports = mongoose.model('MonthlyProgress', monthlyProgressSchema);