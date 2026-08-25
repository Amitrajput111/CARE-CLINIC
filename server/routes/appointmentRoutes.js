const express = require('express');
const router = express.Router();
const { createAppointment, getAppointmentByBookingId, getMyPatientAppointments } = require('../controllers/appointmentController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createAppointmentSchema } = require('../validators/appointmentValidator');

// Public guest or authenticated appointment booking
router.post('/', validate(createAppointmentSchema), createAppointment);
router.get('/track/:bookingId', getAppointmentByBookingId);
router.get('/my-appointments', protect, getMyPatientAppointments);

module.exports = router;
