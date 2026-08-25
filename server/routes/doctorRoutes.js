const express = require('express');
const router = express.Router();
const { getDoctors, getDoctorBySlug, getAvailableSlots } = require('../controllers/doctorController');

router.get('/', getDoctors);
router.get('/:slug', getDoctorBySlug);
router.get('/:doctorId/available-slots', getAvailableSlots);

module.exports = router;
