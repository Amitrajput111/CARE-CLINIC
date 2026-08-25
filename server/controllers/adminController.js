const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const Service = require('../models/Service');
const User = require('../models/User');
const ContactMessage = require('../models/ContactMessage');

const getAdminStats = async (req, res, next) => {
  try {
    const todayStr = new Date().toISOString().split('T')[0];

    const [
      totalAppointments,
      todayAppointments,
      confirmedAppointments,
      completedAppointments,
      activeDoctors,
      totalServices,
      unreadMessages,
      recentAppointments
    ] = await Promise.all([
      Appointment.countDocuments(),
      Appointment.countDocuments({ appointmentDate: todayStr }),
      Appointment.countDocuments({ status: 'confirmed' }),
      Appointment.countDocuments({ status: 'completed' }),
      Doctor.countDocuments({ isActive: true }),
      Service.countDocuments({ isActive: true }),
      ContactMessage.countDocuments({ status: 'unread' }),
      Appointment.find()
        .populate('doctor', 'name specialty')
        .populate('service', 'name')
        .sort({ createdAt: -1 })
        .limit(6)
    ]);

    const revenueAgg = await Appointment.aggregate([
      { $match: { status: { $in: ['confirmed', 'completed'] } } },
      { $group: { _id: null, total: { $sum: '$fee' } } }
    ]);
    const totalRevenue = revenueAgg[0]?.total || 0;

    res.status(200).json({
      success: true,
      stats: {
        totalAppointments,
        todayAppointments,
        confirmedAppointments,
        completedAppointments,
        activeDoctors,
        totalServices,
        unreadMessages,
        totalRevenue
      },
      recentAppointments
    });
  } catch (error) {
    next(error);
  }
};

const getAdminAppointments = async (req, res, next) => {
  try {
    const { status, date, doctorId, search, page = 1, limit = 20 } = req.query;
    let query = {};

    if (status && status !== 'all') {
      query.status = status;
    }
    if (date) {
      query.appointmentDate = date;
    }
    if (doctorId && doctorId !== 'all') {
      query.doctor = doctorId;
    }
    if (search) {
      query.$or = [
        { bookingId: { $regex: search, $options: 'i' } },
        { patientName: { $regex: search, $options: 'i' } },
        { patientPhone: { $regex: search, $options: 'i' } },
        { patientEmail: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [appointments, total] = await Promise.all([
      Appointment.find(query)
        .populate('doctor', 'name specialty qualification opdRoom consultationFee')
        .populate('service', 'name category price')
        .sort({ appointmentDate: -1, appointmentTime: 1 })
        .skip(skip)
        .limit(Number(limit)),
      Appointment.countDocuments(query)
    ]);

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
      appointments
    });
  } catch (error) {
    next(error);
  }
};

const updateAppointmentStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    appointment.status = status;
    if (notes !== undefined) {
      appointment.notes = notes;
    }
    await appointment.save();

    const updated = await Appointment.findById(id)
      .populate('doctor', 'name specialty')
      .populate('service', 'name');

    res.status(200).json({
      success: true,
      message: `Appointment marked as ${status}`,
      appointment: updated
    });
  } catch (error) {
    next(error);
  }
};

const createDoctor = async (req, res, next) => {
  try {
    const slug = req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const doctor = await Doctor.create({
      ...req.body,
      slug
    });
    res.status(201).json({
      success: true,
      message: 'Doctor profile created successfully',
      doctor
    });
  } catch (error) {
    next(error);
  }
};

const updateDoctor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const doctor = await Doctor.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }
    res.status(200).json({
      success: true,
      message: 'Doctor updated successfully',
      doctor
    });
  } catch (error) {
    next(error);
  }
};

const deleteDoctor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const doctor = await Doctor.findByIdAndUpdate(id, { isActive: false }, { new: true });
    res.status(200).json({
      success: true,
      message: 'Doctor deactivated successfully'
    });
  } catch (error) {
    next(error);
  }
};

const createService = async (req, res, next) => {
  try {
    const slug = req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const service = await Service.create({
      ...req.body,
      slug
    });
    res.status(201).json({
      success: true,
      message: 'Service created successfully',
      service
    });
  } catch (error) {
    next(error);
  }
};

const updateService = async (req, res, next) => {
  try {
    const { id } = req.params;
    const service = await Service.findByIdAndUpdate(id, req.body, { new: true });
    res.status(200).json({
      success: true,
      message: 'Service updated successfully',
      service
    });
  } catch (error) {
    next(error);
  }
};

const getContactMessages = async (req, res, next) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      messages
    });
  } catch (error) {
    next(error);
  }
};

const updateMessageStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const msg = await ContactMessage.findByIdAndUpdate(id, { status }, { new: true });
    res.status(200).json({
      success: true,
      message: msg
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminStats,
  getAdminAppointments,
  updateAppointmentStatus,
  createDoctor,
  updateDoctor,
  deleteDoctor,
  createService,
  updateService,
  getContactMessages,
  updateMessageStatus
};
