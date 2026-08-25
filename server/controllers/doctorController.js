const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');

const getDoctors = async (req, res, next) => {
  try {
    const { specialty, search, featured } = req.query;
    let query = { isActive: true };

    if (specialty && specialty !== 'All') {
      query.specialty = new RegExp(`^${specialty}$`, 'i');
    }

    if (featured === 'true') {
      query.isFeatured = true;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { specialty: { $regex: search, $options: 'i' } },
        { qualification: { $regex: search, $options: 'i' } }
      ];
    }

    const doctors = await Doctor.find(query).sort({ isFeatured: -1, rating: -1, experienceYears: -1 });

    res.status(200).json({
      success: true,
      count: doctors.length,
      doctors
    });
  } catch (error) {
    next(error);
  }
};

const getDoctorBySlug = async (req, res, next) => {
  try {
    const doctor = await Doctor.findOne({ slug: req.params.slug, isActive: true });
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    res.status(200).json({
      success: true,
      doctor
    });
  } catch (error) {
    next(error);
  }
};

const getAvailableSlots = async (req, res, next) => {
  try {
    const { doctorId } = req.params;
    const { date } = req.query; // format: YYYY-MM-DD

    if (!date) {
      return res.status(400).json({
        success: false,
        message: 'Date parameter (YYYY-MM-DD) is required.'
      });
    }

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    // Determine day of week for requested date
    const dateObj = new Date(date + 'T00:00:00');
    const dayOfWeek = dateObj.getDay(); // 0 = Sunday, 1 = Monday, etc.

    // Find doctor's availability schedule for that day
    const daySchedule = doctor.availability.find(a => a.dayOfWeek === dayOfWeek);
    if (!daySchedule || !daySchedule.slots || daySchedule.slots.length === 0) {
      return res.status(200).json({
        success: true,
        date,
        dayName: dateObj.toLocaleDateString('en-IN', { weekday: 'long' }),
        totalSlots: 0,
        availableCount: 0,
        slots: [],
        message: `Doctor is not scheduled for consultations on ${dateObj.toLocaleDateString('en-IN', { weekday: 'long' })}.`
      });
    }

    // Fetch existing active appointments for this doctor on this date
    const existingAppointments = await Appointment.find({
      doctor: doctorId,
      appointmentDate: date,
      status: { $nin: ['cancelled'] }
    }).select('appointmentTime');

    const bookedTimes = new Set(existingAppointments.map(a => a.appointmentTime));

    const slotDetails = daySchedule.slots.map(slot => ({
      time: slot,
      isAvailable: !bookedTimes.has(slot)
    }));

    res.status(200).json({
      success: true,
      date,
      dayName: daySchedule.dayName,
      totalSlots: daySchedule.slots.length,
      availableCount: slotDetails.filter(s => s.isAvailable).length,
      slots: slotDetails
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDoctors, getDoctorBySlug, getAvailableSlots };
