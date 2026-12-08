const { Schema, model } = require('mongoose');
module.exports = model('Hub', new Schema({
  name: { type: String, required: [true, 'Hub name is required'] },
  city: { type: String, required: [true, 'City is required'] },
  pincode: { type: String, required: [true, 'Pincode is required'], match: [/^\d{6}$/, 'Pincode must be 6 digits'] },
  isOperational: { type: Boolean, default: true },
}, { timestamps: true }));
