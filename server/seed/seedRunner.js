require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Service = require('../models/Service');
const Appointment = require('../models/Appointment');
const ContactMessage = require('../models/ContactMessage');
const { doctorsData, servicesData } = require('./seedData');

const seedDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/care_clinic';
    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing collections
    await Promise.all([
      User.deleteMany({}),
      Doctor.deleteMany({}),
      Service.deleteMany({}),
      Appointment.deleteMany({}),
      ContactMessage.deleteMany({})
    ]);
    console.log('Cleared existing records.');

    // Seed Admin and Demo Patient Users
    const adminUser = await User.create({
      name: 'Dr. Anand Verma (Medical Director)',
      email: 'admin@careclinic.in',
      password: 'Admin@123password',
      phone: '+91 98765 43210',
      role: 'admin'
    });

    const demoPatient = await User.create({
      name: 'Rohan Sharma',
      email: 'patient@example.com',
      password: 'Patient@123',
      phone: '+91 98111 22334',
      role: 'patient'
    });
    console.log('Seeded Admin & Demo Patient accounts.');

    // Seed Doctors
    const doctors = await Doctor.insertMany(doctorsData);
    console.log(`Seeded ${doctors.length} doctors.`);

    // Seed Services
    const services = await Service.insertMany(servicesData);
    console.log(`Seeded ${services.length} clinic services.`);

    // Seed Initial Demo Appointments
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

    const demoAppointments = [
      {
        bookingId: 'CC-2026-881901',
        patientName: 'Rohan Sharma',
        patientEmail: 'patient@example.com',
        patientPhone: '+91 98111 22334',
        patientAge: 38,
        patientGender: 'Male',
        doctor: doctors[0]._id, // Dr. Arjun Rampal Varma (Cardiology)
        service: services[0]._id, // Executive Checkup
        appointmentDate: today,
        appointmentTime: '10:00 AM',
        status: 'confirmed',
        consultationType: 'in-person',
        symptoms: 'Annual executive cardiac checkup and lipid monitoring.',
        notes: 'Patient requested reports via WhatsApp as well.',
        fee: 2499,
        paymentStatus: 'pay_at_clinic',
        user: demoPatient._id
      },
      {
        bookingId: 'CC-2026-881902',
        patientName: 'Meera Nambiar',
        patientEmail: 'meera.nambiar@example.com',
        patientPhone: '+91 98222 33445',
        patientAge: 29,
        patientGender: 'Female',
        doctor: doctors[2]._id, // Dr. Rajeshwari (Gynecology)
        service: services[2]._id, // Well Woman
        appointmentDate: today,
        appointmentTime: '11:30 AM',
        status: 'confirmed',
        consultationType: 'in-person',
        symptoms: 'Routine antenatal checkup (Second trimester).',
        notes: 'Requires USG scan review.',
        fee: 2999,
        paymentStatus: 'pay_at_clinic'
      },
      {
        bookingId: 'CC-2026-881903',
        patientName: 'Kabir Mehta',
        patientEmail: 'kabir.mehta@example.com',
        patientPhone: '+91 98333 44556',
        patientAge: 6,
        patientGender: 'Male',
        doctor: doctors[1]._id, // Dr. Sunita (Pediatrics)
        service: services[4]._id, // Child Immunization
        appointmentDate: tomorrow,
        appointmentTime: '09:30 AM',
        status: 'confirmed',
        consultationType: 'in-person',
        symptoms: 'MMR Booster and growth check.',
        notes: 'First time at CARE CLINIC.',
        fee: 950,
        paymentStatus: 'pay_at_clinic'
      },
      {
        bookingId: 'CC-2026-881904',
        patientName: 'Suresh Chandra',
        patientEmail: 'suresh.c@example.com',
        patientPhone: '+91 98444 55667',
        patientAge: 64,
        patientGender: 'Male',
        doctor: doctors[3]._id, // Dr. Vikramaditya Sen (Ortho)
        service: services[5]._id, // Orthopedic Pain
        appointmentDate: tomorrow,
        appointmentTime: '02:30 PM',
        status: 'confirmed',
        consultationType: 'in-person',
        symptoms: 'Chronic bilateral knee joint pain, morning stiffness.',
        notes: 'Bring previous knee X-Ray films.',
        fee: 1599,
        paymentStatus: 'pay_at_clinic'
      }
    ];

    await Appointment.insertMany(demoAppointments);
    console.log(`Seeded ${demoAppointments.length} demo appointments.`);

    // Seed Contact Messages
    await ContactMessage.insertMany([
      {
        name: 'Pooja Hegde',
        email: 'pooja.hegde@example.com',
        phone: '+91 97123 45678',
        subject: 'Corporate Health Checkup Tie-ups',
        message: 'Hello CARE CLINIC team, we would like to arrange executive annual health checkups for our 65 Bangalore office employees. Kindly share your corporate wellness catalog.',
        status: 'unread'
      },
      {
        name: 'Harish Babu',
        email: 'harish.b@example.com',
        phone: '+91 96111 88990',
        subject: 'Sunday OPD Timings Query',
        message: 'Is Dr. Venkatesh available this coming Sunday for diabetic medicine review?',
        status: 'read'
      }
    ]);
    console.log('Seeded demo contact inquiries.');

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedDB();
