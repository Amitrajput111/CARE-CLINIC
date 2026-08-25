const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const Service = require('../models/Service');

function generateBookingId() {
  const year = new Date().getFullYear();
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `CC-${year}-${randomDigits}`;
}

const createAppointment = async (req, res, next) => {
  try {
    const {
      patientName,
      patientEmail,
      patientPhone,
      patientAge,
      patientGender,
      doctor: doctorId,
      service: serviceId,
      appointmentDate,
      appointmentTime,
      consultationType,
      symptoms,
      notes
    } = req.body;

    const doctor = await Doctor.findById(doctorId);
    if (!doctor || !doctor.isActive) {
      return res.status(404).json({
        success: false,
        message: 'The requested doctor is not available.'
      });
    }

    // Double-booking collision check
    const existingBooking = await Appointment.findOne({
      doctor: doctorId,
      appointmentDate,
      appointmentTime,
      status: { $nin: ['cancelled'] }
    });

    if (existingBooking) {
      return res.status(409).json({
        success: false,
        message: 'This appointment slot has just been booked by another patient. Please choose another time.'
      });
    }

    let servicePrice = doctor.consultationFee;
    let serviceDoc = null;
    if (serviceId) {
      serviceDoc = await Service.findById(serviceId);
      if (serviceDoc) {
        servicePrice = serviceDoc.price;
      }
    }

    const bookingId = generateBookingId();

    const appointment = await Appointment.create({
      bookingId,
      patientName,
      patientEmail,
      patientPhone,
      patientAge: patientAge || null,
      patientGender: patientGender || 'Male',
      doctor: doctorId,
      service: serviceId || null,
      appointmentDate,
      appointmentTime,
      consultationType: consultationType || 'in-person',
      symptoms: symptoms || '',
      notes: notes || '',
      fee: servicePrice,
      status: 'confirmed',
      user: req.user ? req.user._id : null
    });

    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate('doctor', 'name specialty qualification opdRoom image consultationFee')
      .populate('service', 'name category price durationMinutes');

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully!',
      appointment: populatedAppointment
    });
  } catch (error) {
    next(error);
  }
};

const getAppointmentByBookingId = async (req, res, next) => {
  try {
    const { bookingId } = req.params;
    const { identifier } = req.query; // optional phone or email verification

    const query = { bookingId: bookingId.toUpperCase() };

    const appointment = await Appointment.findOne(query)
      .populate('doctor', 'name specialty qualification opdRoom image consultationFee')
      .populate('service', 'name category price durationMinutes');

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'No appointment found with the given Booking ID.'
      });
    }

    if (identifier) {
      const cleanIdent = identifier.trim().toLowerCase();
      const matchEmail = appointment.patientEmail.toLowerCase() === cleanIdent;
      const matchPhone = appointment.patientPhone.replace(/\D/g, '') === cleanIdent.replace(/\D/g, '');

      if (!matchEmail && !matchPhone) {
        return res.status(403).json({
          success: false,
          message: 'Verification failed. The phone number or email did not match this booking record.'
        });
      }
    }

    res.status(200).json({
      success: true,
      appointment
    });
  } catch (error) {
    next(error);
  }
};

const getMyPatientAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({
      $or: [
        { user: req.user._id },
        { patientEmail: req.user.email.toLowerCase() }
      ]
    })
      .populate('doctor', 'name specialty qualification opdRoom image consultationFee')
      .populate('service', 'name category price durationMinutes')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      appointments
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createAppointment, getAppointmentByBookingId, getMyPatientAppointments };
