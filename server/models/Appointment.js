const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema(
  {
    bookingId: { type: String, required: true, unique: true, uppercase: true },
    patientName: { type: String, required: true, trim: true },
    patientEmail: { type: String, required: true, lowercase: true, trim: true },
    patientPhone: { type: String, required: true, trim: true },
    patientAge: { type: Number, min: 0, max: 120 },
    patientGender: { type: String, enum: ['Male', 'Female', 'Other', 'Prefer not to say'], default: 'Male' },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    service: { type: mongoose.Schema.Types.ObjectId, ref: 'Service' },
    appointmentDate: { type: String, required: true }, // Format: YYYY-MM-DD
    appointmentTime: { type: String, required: true }, // e.g. '10:30 AM'
    status: {
      type: String,
      enum: ['confirmed', 'completed', 'cancelled', 'rescheduled', 'pending'],
      default: 'confirmed'
    },
    consultationType: {
      type: String,
      enum: ['in-person', 'teleconsultation'],
      default: 'in-person'
    },
    symptoms: { type: String, default: '' },
    notes: { type: String, default: '' },
    fee: { type: Number, required: true },
    paymentStatus: { type: String, enum: ['pay_at_clinic', 'paid', 'refunded'], default: 'pay_at_clinic' },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

appointmentSchema.index({ doctor: 1, appointmentDate: 1, appointmentTime: 1 });

module.exports = mongoose.model('Appointment', appointmentSchema);
