const { z } = require('zod');

const createAppointmentSchema = z.object({
  patientName: z.string().min(2, 'Patient name must be at least 2 characters'),
  patientEmail: z.string().email('Valid email address is required'),
  patientPhone: z.string().min(10, 'Valid 10-digit phone number is required'),
  patientAge: z.coerce.number().min(0).max(120).optional(),
  patientGender: z.enum(['Male', 'Female', 'Other', 'Prefer not to say']).optional(),
  doctor: z.string().min(1, 'Doctor ID is required'),
  service: z.string().optional().nullable(),
  appointmentDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format'),
  appointmentTime: z.string().min(1, 'Appointment time is required'),
  consultationType: z.enum(['in-person', 'teleconsultation']).default('in-person'),
  symptoms: z.string().max(1000).optional(),
  notes: z.string().max(1000).optional()
});

const updateAppointmentStatusSchema = z.object({
  status: z.enum(['confirmed', 'completed', 'cancelled', 'rescheduled', 'pending']),
  notes: z.string().optional()
});

module.exports = { createAppointmentSchema, updateAppointmentStatusSchema };
