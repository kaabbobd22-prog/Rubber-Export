const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  companyName: String,
  product: String,
  message: String,
  status: { type: String, default: 'new' } // new, contacted, closed
}, { timestamps: true });

module.exports = mongoose.model('Inquiry', inquirySchema);