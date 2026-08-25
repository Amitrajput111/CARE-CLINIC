const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { updateAppointmentStatusSchema } = require('../validators/appointmentValidator');

// Protect all admin routes
router.use(protect);
router.use(authorize('admin', 'staff'));

router.get('/stats', getAdminStats);
router.get('/appointments', getAdminAppointments);
router.patch('/appointments/:id/status', validate(updateAppointmentStatusSchema), updateAppointmentStatus);

router.post('/doctors', createDoctor);
router.put('/doctors/:id', updateDoctor);
router.delete('/doctors/:id', deleteDoctor);

router.post('/services', createService);
router.put('/services/:id', updateService);

router.get('/messages', getContactMessages);
router.patch('/messages/:id/status', updateMessageStatus);

module.exports = router;
