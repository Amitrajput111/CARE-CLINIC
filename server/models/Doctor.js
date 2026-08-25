const mongoose = require('mongoose');

const availabilitySchema = new mongoose.Schema({
  dayOfWeek: { type: Number, required: true, min: 0, max: 6 },
  dayName: { type: String, required: true },
  startTime: { type: String, default: '09:00 AM' },
  endTime: { type: String, default: '05:00 PM' },
  slots: [{ type: String, required: true }]
}, { _id: false });

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    specialty: { type: String, required: true, trim: true },
    qualification: { type: String, required: true },
    experienceYears: { type: Number, required: true, min: 0 },
    bio: { type: String, required: true },
    about: { type: String },
    languages: [{ type: String }],
    image: { type: String, default: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600' },
    consultationFee: { type: Number, required: true },
    rating: { type: Number, default: 4.9, min: 1, max: 5 },
    reviewCount: { type: Number, default: 45 },
    opdRoom: { type: String, default: 'OPD Consultation Wing B, Room 204' },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    availability: [availabilitySchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Doctor', doctorSchema);
